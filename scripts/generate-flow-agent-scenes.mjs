import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';

/**
 * Parallel Batch Scene Generator via Google Flow Agent Mode.
 * 
 * Instead of generating images serially one-by-one with pacing pauses,
 * this hands all scenes to Flow's built-in Agent Mode, which runs them
 * in parallel in the browser (minutes for a full batch instead of 10+ min).
 * 
 * Usage:
 *   node scripts/generate-flow-agent-scenes.mjs <projectDir> <aspectRatio> [optionalRefImage]
 */

const { LocalCore } = await import('/Volumes/Mac-Projekte/Home/flow-mcp/dist/core.js');

export async function generateScenesWithAgent({ projectDir, scenes, aspectRatio = '9:16', referenceImage = null }) {
  console.log(`🚀 Starte parallele Agent-Generierung für ${scenes.length} Szenen (${aspectRatio})...`);
  
  process.env.FLOW_MCP_OUTPUT = projectDir;
  const core = new LocalCore();

  const references = referenceImage && existsSync(referenceImage)
    ? [{ name: 'style-master', image: referenceImage }]
    : undefined;

  const res = await core.agent({
    project: 'agent-scenes',
    scenes: scenes.map(s => (typeof s === 'string' ? s : s.prompt)),
    aspect_ratio: aspectRatio,
    download_quality: 'upscaled',
    references
  });

  const jobId = res.jobs[0].id;
  console.log(`📋 Flow Agent Job eingereiht: ${jobId}`);

  let finished = false;
  let waitRes = null;
  while (!finished) {
    waitRes = await core.wait({ job_ids: [jobId], timeout_seconds: 30 });
    finished = waitRes.finished;
    const currentJob = waitRes.jobs[0];
    console.log(`⏳ Status: ${currentJob.status} | Fortschritt: ${currentJob.progress || 'läuft...'}`);
    if (currentJob.status === 'failed') {
      throw new Error(`Flow Agent Batch fehlgeschlagen: ${currentJob.error || 'Unbekannter Fehler'}`);
    }
  }

  const finalJob = waitRes.jobs[0];
  const generatedFiles = finalJob.files || [];
  console.log(`✅ Flow Agent Batch abgeschlossen! ${generatedFiles.length} Bild(er) erhalten.`);

  const targetImagesDir = path.join(projectDir, 'images');
  mkdirSync(targetImagesDir, { recursive: true });

  // Map generated images to "Bild 01.png", "Bild 02.png", etc.
  generatedFiles.forEach((srcFile, idx) => {
    const numStr = String(idx + 1).padStart(2, '0');
    const dest = path.join(targetImagesDir, `Bild ${numStr}.png`);
    copyFileSync(srcFile, dest);
    console.log(`📁 Bild ${numStr}.png zugeordnet: ${path.basename(srcFile)} -> ${dest}`);
  });

  return generatedFiles;
}
