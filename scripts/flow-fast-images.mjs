import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { chromium } from '/Volumes/Mac-Projekte/Home/flow-mcp/node_modules/playwright-core/index.mjs';

/**
 * Fast, UI-resilient Google Flow image generator via Chrome CDP (port 9333).
 * Avoids flow-mcp's broken radio/agent timeouts and fetches full-resolution images.
 *
 * Usage:
 *   node scripts/flow-fast-images.mjs <jobsJsonPath>
 *
 * jobsJsonPath format:
 *   {
 *     "targetDir": "/abs/path/to/00-bildprompts/images",
 *     "aspectRatio": "9:16",
 *     "scenes": [{ "num": 1, "filename": "Bild 01.png", "prompt": "..." }]
 *   }
 */

async function ensureComposerSettings(page, aspectRatio = '9:16') {
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(250);

  const settingsBtn = page.locator('button', { hasText: /Video ·|Image ·|crop_/ }).first();
  if (await settingsBtn.isVisible().catch(() => false)) {
    const txt = (await settingsBtn.innerText().catch(() => '')).toLowerCase();
    const arNeedle = aspectRatio.toLowerCase();
    if (!txt.includes('image') || !txt.includes(arNeedle) || !txt.includes('x1')) {
      await settingsBtn.click();
      await page.waitForTimeout(450);

      const clickIfNeeded = async (re) => {
        const btn = page.locator('button[role="radio"], button').filter({ hasText: re }).first();
        if (await btn.isVisible().catch(() => false)) {
          const checked = await btn.getAttribute('aria-checked').catch(() => null);
          if (checked !== 'true') {
            await btn.click({ force: true });
            await page.waitForTimeout(250);
          }
        }
      };

      await clickIfNeeded(/^image\s*Image$/i);
      await clickIfNeeded(new RegExp(aspectRatio.replace(':', '\\:')));
      await clickIfNeeded(/^x1$/i);
      await page.keyboard.press('Escape').catch(() => {});
      await page.waitForTimeout(250);
    }
  }
}

function newestDownload(downloadsDir, beforeFiles) {
  const nowFiles = readdirSync(downloadsDir).filter((f) => !f.endsWith('.crdownload') && !f.endsWith('.tmp'));
  const added = nowFiles.filter((f) => !beforeFiles.has(f));
  if (!added.length) return null;
  added.sort((a, b) => statSync(path.join(downloadsDir, b)).mtimeMs - statSync(path.join(downloadsDir, a)).mtimeMs);
  return path.join(downloadsDir, added[0]);
}

async function downloadFullResOrFetch(page, tileImgSelector, newSrc, destPath) {
  const downloadsDir = path.join(homedir(), 'Downloads');
  const beforeFiles = new Set(existsSync(downloadsDir) ? readdirSync(downloadsDir) : []);

  // Try clicking the tile's Download menu for full-res original/upscaled first
  try {
    const tile = page.locator('flow-grid-tile-container').filter({ has: page.locator(`img[src="${newSrc}"]`) }).first();
    await tile.hover({ timeout: 3000 });
    const moreBtn = tile.locator('button', { hasText: 'more_vert' }).first();
    if (await moreBtn.isVisible().catch(() => false)) {
      await moreBtn.click({ timeout: 3000 });
      const dlItem = page.getByRole('menuitem', { name: /download/i }).first();
      if (await dlItem.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) {
        await dlItem.click();
        const upscaled = page.locator('[role="menuitem"]:not([aria-disabled="true"]):not([disabled])').filter({ hasText: /upscaled|2k/i }).first();
        const orig = page.getByRole('menuitem', { name: /original/i }).first();
        if (await upscaled.isVisible().catch(() => false)) {
          await upscaled.click();
        } else if (await orig.isVisible().catch(() => false)) {
          await orig.click();
        }
        const deadline = Date.now() + 25_000;
        while (Date.now() < deadline) {
          await page.waitForTimeout(800);
          const dl = newestDownload(downloadsDir, beforeFiles);
          if (dl) {
            copyFileSync(dl, destPath);
            return 'full-download';
          }
        }
      }
    }
  } catch {
    // Fallback to direct authenticated fetch below
  }

  // Fallback: strip small thumbnail size params if Googleusercontent URL, then fetch
  const fullUrl = newSrc.replace(/=w\d+-h\d+[^&]*/i, '=s0').replace(/=s\d+[^&]*/i, '=s0');
  const b64 = await page.evaluate(async (url) => {
    const resp = await fetch(url);
    const buf = await resp.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }, fullUrl);
  writeFileSync(destPath, Buffer.from(b64, 'base64'));
  return 'direct-fetch';
}

async function main() {
  const jobsPath = process.argv[2];
  if (!jobsPath) {
    console.error('Usage: node scripts/flow-fast-images.mjs <jobsJsonPath>');
    process.exit(1);
  }
  const spec = JSON.parse(readFileSync(jobsPath, 'utf8'));
  const targetDir = spec.targetDir;
  const aspectRatio = spec.aspectRatio || '9:16';
  const scenes = spec.scenes || [];
  mkdirSync(targetDir, { recursive: true });

  const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
  let page = browser.contexts().flatMap((c) => c.pages()).find((p) => p.url().includes('flow.google.com/project'));
  if (!page) {
    // Open a new Flow project if none is open
    const { LocalCore } = await import('/Volumes/Mac-Projekte/Home/flow-mcp/dist/core.js');
    const core = new LocalCore();
    await core.new_project({ title: `Fast Batch ${Date.now()}` });
    page = browser.contexts().flatMap((c) => c.pages()).find((p) => p.url().includes('flow.google.com/project'));
  }
  if (!page) throw new Error('Kein offenes Google-Flow-Projekt in Chrome gefunden.');

  await page.bringToFront();
  await ensureComposerSettings(page, aspectRatio);

  for (const scene of scenes) {
    const filename = scene.filename || `Bild ${String(scene.num).padStart(2, '0')}.png`;
    const dest = path.join(targetDir, filename);
    if (existsSync(dest)) {
      console.log(`⏭️  ${filename} existiert bereits, übersprungen.`);
      continue;
    }

    const beforeSrcs = await page.evaluate(() =>
      [...document.querySelectorAll('flow-image-tile img')].map((img) => img.src).filter(Boolean)
    );

    const textbox = page.locator('[role="textbox"], textarea').first();
    await textbox.click();
    await page.keyboard.press('Meta+A');
    await page.keyboard.press('Backspace');
    await textbox.fill(scene.prompt);
    await page.waitForTimeout(200);

    await page.locator('button', { hasText: 'arrow_forward' }).first().click();

    let newSrc = null;
    const deadline = Date.now() + 90_000;
    while (Date.now() < deadline) {
      await page.waitForTimeout(1500);
      newSrc = await page.evaluate((prev) => {
        const imgs = [...document.querySelectorAll('flow-image-tile img')];
        for (const img of imgs) {
          if (img.src && !prev.includes(img.src) && img.complete && img.naturalWidth > 150) {
            return img.src;
          }
        }
        return null;
      }, beforeSrcs);
      if (newSrc) break;
    }

    if (!newSrc) throw new Error(`Timeout bei ${filename}`);
    const mode = await downloadFullResOrFetch(page, 'flow-image-tile img', newSrc, dest);
    console.log(`✅ ${filename} (${mode}) gespeichert!`);
    await page.waitForTimeout(1000);
  }

  console.log('🎉 Flow-Fast-Batch komplett abgeschlossen!');
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Flow-Fast Fehler:', err);
  process.exit(1);
});
