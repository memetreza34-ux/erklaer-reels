import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

/**
 * Parallel Cover Candidate Generator via Google Flow Agent Mode (2K upscaled).
 * Generates 3 cover candidates in parallel so the agent can visually inspect them,
 * pick the strongest one as THUMBNAIL.png, and delete the other two autonomously.
 */
const { LocalCore } = await import('/Volumes/Mac-Projekte/Home/flow-mcp/dist/core.js');

export async function generateCoverCandidates({ exportDir, prompts, aspectRatio = '9:16' }) {
  if (!Array.isArray(prompts) || prompts.length === 0) {
    throw new Error('Mindestens ein Cover-Prompt wird benötigt.');
  }

  console.log(`🎨 Starte parallele Generierung von ${prompts.length} Cover-Kandidaten (${aspectRatio}, 2K)...`);
  process.env.FLOW_MCP_OUTPUT = exportDir;
  const core = new LocalCore();

  const res = await core.agent({
    project: 'cover-candidates',
    scenes: prompts,
    aspect_ratio: aspectRatio,
    download_quality: 'upscaled'
  });

  const jobId = res.jobs[0].id;
  let finished = false;
  let waitRes = null;
  while (!finished) {
    waitRes = await core.wait({ job_ids: [jobId], timeout_seconds: 30 });
    finished = waitRes.finished;
    const job = waitRes.jobs[0];
    if (job.status === 'failed') {
      throw new Error(`Cover-Generierung fehlgeschlagen: ${job.error || 'Unbekannter Fehler'}`);
    }
  }

  const files = waitRes.jobs[0].files || [];
  mkdirSync(exportDir, { recursive: true });

  const saved = [];
  const labels = ['a', 'b', 'c'];
  files.forEach((srcFile, idx) => {
    const label = labels[idx] ?? String(idx + 1);
    const targetName = `cover-kandidat-${label}${path.extname(srcFile)}`;
    const targetPath = path.join(exportDir, targetName);
    copyFileSync(srcFile, targetPath);
    saved.push(targetPath);
    console.log(`✅ Kandidat ${label.toUpperCase()} gespeichert: ${targetPath}`);
  });

  return saved;
}
