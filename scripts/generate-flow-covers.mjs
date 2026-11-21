import { copyFileSync, existsSync, mkdirSync, readdirSync, renameSync } from 'node:fs';
import path from 'node:path';

process.env.FLOW_MCP_OUTPUT = '/Users/arman/.gemini/antigravity/scratch/erklaer-reels/shorts/2026-KW47_16-11_bis_22-11/warum-darf-die-schweiz-keine-waffen-liefern/03-export';

const { LocalCore } = await import('/Volumes/Mac-Projekte/Home/flow-mcp/dist/core.js');

const covers = [
  {
    name: 'cover-kandidat-a',
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Main focal illustration: A determined Swiss Countryball with red flag and bold white cross stands centered in the lower third before a colossal, modern Swiss anti-aircraft tank (Oerlikon system) tucked into snowy alpine peaks. Across the gun barrel hangs an enormous glowing red padlock with bold German stencil text: "WAFFEN VERBOTEN!". Dramatic moody sky over the Matterhorn, clean bold dark black outlines, tasteful flat 2D vector styling, balanced mobile legibility in 9:16 vertical. No human figures, no photorealism, no 3D. German text only: "WAFFEN VERBOTEN!".'
  },
  {
    name: 'cover-kandidat-b',
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Main focal illustration: Symmetrical vertical composition: An imposing Swiss shield with white cross stands at the center. Behind it, modern missile launchers and tanks are chained down with heavy steel chains. Above the scene in the top third, massive bold yellow German text: "WARUM KEINE WAFFEN?". Flat 2D vector style, bold outlines, serious editorial palette of Swiss red, steel grey and mountain navy. No humans, perfectly round countryball aesthetics. German text only: "WARUM KEINE WAFFEN?".'
  },
  {
    name: 'cover-kandidat-c',
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Main focal illustration: A dramatic border crossing in the Alps: German and Spanish Countryballs stand helpless with empty cargo flatbed trucks before a giant red-and-white striped Swiss barrier gate locked shut. Swiss Countryball with border guard peaked cap firmly points to a sign: "STRIKT NEUTRAL". Clean vector lines, flat muted colors, high-contrast 9:16 layout. German text only: "STRIKT NEUTRAL".'
  }
];

async function main() {
  console.log('🎨 Starte Generierung der 3 Cover-Kandidaten via Google Flow...');
  const core = new LocalCore();

  const scenes = covers.map(c => ({
    prompt: c.prompt,
    type: 'image',
    aspect_ratio: '9:16',
    max_credits: 0
  }));

  const res = await core.generate({
    project: 'cover-candidates',
    scenes
  });

  console.log('Generierung eingereiht in:', res.output_dir);
  console.log('Jobs:', res.jobs.map(j => j.id));

  // Warten bis alle fertig sind
  let waitRes;
  do {
    waitRes = await core.wait({ job_ids: res.jobs.map(j => j.id), timeout_seconds: 60 });
    console.log('Status:', waitRes.jobs.map(j => `${j.id}: ${j.status}`));
  } while (!waitRes.finished);

  console.log('Alle 3 Cover fertig generiert!');
  
  // Kopiere und benenne nach cover-kandidat-a.png, cover-kandidat-b.png, cover-kandidat-c.png
  const exportDir = '/Users/arman/.gemini/antigravity/scratch/erklaer-reels/shorts/2026-KW47_16-11_bis_22-11/warum-darf-die-schweiz-keine-waffen-liefern/03-export';
  const outDir = res.output_dir;

  waitRes.jobs.forEach((job, idx) => {
    if (job.files && job.files.length > 0) {
      const srcFile = job.files[0];
      const targetName = `${covers[idx].name}${path.extname(srcFile)}`;
      const targetPath = path.join(exportDir, targetName);
      copyFileSync(srcFile, targetPath);
      console.log(`✅ ${covers[idx].name} gespeichert unter: ${targetPath}`);
    }
  });

  process.exit(0);
}

main().catch(err => {
  console.error('FEHLER bei Cover-Generierung:', err);
  process.exit(1);
});
