import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';

process.env.FLOW_MCP_OUTPUT = '/Users/arman/.gemini/antigravity/scratch/erklaer-reels/shorts/2026-KW47_16-11_bis_22-11/warum-darf-die-schweiz-keine-waffen-liefern/00-bildprompts';
process.env.FLOW_MCP_PAUSE_MIN_S = '5';
process.env.FLOW_MCP_PAUSE_MAX_S = '10';

const { LocalCore } = await import('/Volumes/Mac-Projekte/Home/flow-mcp/dist/core.js');

const scenes = [
  {
    num: 1,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Swiss Countryball standing proudly in the foreground against majestic Swiss alpine peaks, pointing toward an ultra-modern dual-barrel anti-aircraft gun and stacked olive-green ammunition crates marked with Swiss inspection stamps. Clean graphic 2D vector art, bold black outlines, vibrant red and mountain navy palette, balanced mobile composition. German on-screen text: "MADE IN SWITZERLAND".'
  },
  {
    num: 2,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Close-up vertical macro shot inside an advanced high-tech Swiss defense factory: robotic arms precisely assembling shiny 35mm armor-piercing anti-aircraft shells on a conveyor belt. Modern industrial minimalist 2D vector graphic. German on-screen text: "PRÄZISIONSTECHNIK".'
  },
  {
    num: 3,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. A heavy military ammunition crate sealed with a massive red padlock and yellow police caution tape across the latch. In front, a bold red octagonal stop sign with a crossed-out bullet icon. High-contrast 2D explainer style. German on-screen text: "EXPORT VERBOTEN".'
  },
  {
    num: 4,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Two European Countryballs (Germany with black-red-gold flag, Spain with red-yellow flag) standing outside a massive reinforced bunker door in the Swiss mountains, looking puzzled at a closed gate notice. Flat 2D vector illustration, expressive white countryball eyes. German on-screen text: "KEINE LIEFERUNG".'
  },
  {
    num: 5,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Swiss Countryball looking thoughtfully toward the viewer, with a glowing thought bubble containing a glowing golden balance scale over the iconic silhouette of the Swiss Alps. Clean minimalist editorial styling. German on-screen text: "NEUTRALITÄT".'
  },
  {
    num: 6,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Historical scene 1815: European delegates and monarchs gathered around an ornate treaty desk in Vienna under chandeliers, signing a grand parchment treaty with red wax seals. Antique minimalist 2D styling, warm sepia and royal blue tones. German on-screen text: "WIENER KONGRESS 1815".'
  },
  {
    num: 7,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Historic map of Central Europe from 1815 in 9:16 format: Switzerland is highlighted as a glowing sanctuary surrounded by protective border walls while distant war smoke drifts across surrounding empires. Clean cartographic 2D vector style. German on-screen text: "EWIGE NEUTRALITÄT".'
  },
  {
    num: 8,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. An ancient legal parchment scroll of the 1907 Hague Convention illuminated on a judge\'s oak lectern with a wooden gavel resting beside it. Detailed flat 2D legal artwork. German on-screen text: "HAAGER ABKOMMEN 1907".'
  },
  {
    num: 9,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Balanced judicial scale in the center: Left scale pan holds military supplies of one faction, right pan holds supplies of another faction; the scale is perfectly level, guarded by a neutral Swiss seal. Graphic 2D schema. German on-screen text: "GLEICHBEHANDLUNG".'
  },
  {
    num: 10,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Swiss Countryball holding two palms out in a firm stopping gesture between two opposing armored armies in the background, denying passage to all. Clean bold outlines, flat colors. German on-screen text: "NICHTEINMISCHUNG".'
  },
  {
    num: 11,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. The grand neo-renaissance facade of the Swiss Parliament Building (Bundeshaus) in Bern, towering in vertical perspective under dramatic blue sky, with a huge Swiss law book in the foreground. Clean 2D architectural vector art. German on-screen text: "KRIEGSMATERIALGESETZ".'
  },
  {
    num: 12,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Official treaty desk top-down angle: A formal contract titled "ENDVERBLEIBSERKLÄRUNG" being stamped with a heavy brass stamp leaving an indelible red official seal. Crisp 2D legal document illustration. German on-screen text: "NICHTWIEDERAUSFUHR".'
  },
  {
    num: 13,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Symbolic visual concept: Heavy iron chains bolt a wooden ammunition crate directly into the concrete floor of a European bunker, symbolizing that the cargo can never legally be moved across borders. Clean graphic 2D vector style. German on-screen text: "VERBINDLICHE KLAUSEL".'
  },
  {
    num: 14,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. German Countryball sitting atop an armored anti-aircraft tank (Gepard style) looking with disappointment at an open, empty ammunition hatch with an empty battery gauge icon. High-impact 2D editorial storytelling. German on-screen text: "MUNITIONSBLOCKADE".'
  },
  {
    num: 15,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Swiss customs guard Countryball standing resolutely in front of a convoy of olive-green European military transport trucks, holding up a red stop paddle at the alpine border post. Bold graphic 2D vector art. German on-screen text: "EXPORT STOPP".'
  },
  {
    num: 16,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Visual paradox split composition: On one side, gleaming Swiss high-tech defense weapons; on the other side, an industrial factory gate padlocked shut with question marks in the sky. Clean 2D graphic contrast. German on-screen text: "DAS PARADOXON".'
  },
  {
    num: 17,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. An international procurement table: Several buyer Countryballs turning their backs on Swiss brochures and signing supply contracts with other European flags (France, Sweden, USA). Dynamic 2D vector composition. German on-screen text: "KUNDEN WECHSELN AB".'
  },
  {
    num: 18,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. An executive desk inside a Swiss defense contractor office: An order ledger book shows falling red graphs and canceled contract stamps beside a window overlooking quiet factory grounds. Editorial 2D infographic styling. German on-screen text: "AUFTRAGSRÜCKGANG".'
  },
  {
    num: 19,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Swiss Countryball balancing skillfully on a razor-sharp mountain ridge between two deep valleys: one valley filled with international trade, the other with strict constitutional law. Stunning 2D mountain art. German on-screen text: "DER PREIS DER NEUTRALITÄT".'
  },
  {
    num: 20,
    prompt: 'Independently generate ONE premium vertical 9:16 Serious Minimal Countryball Explainer flat 2D image. Grand final scene in vertical 9:16: Swiss Countryball standing proudly atop the summit of an alpine mountain at sunset, holding the glowing white cross flag high against the twilight sky. Resolute, timeless 2D vector art with bold black outlines and epic mobile clarity. German on-screen text: "STRIKT NEUTRAL".'
  }
];

async function main() {
  console.log('🎨 Starte Generierung der 20 Szenenbilder (Bild 01–20) via Google Flow...');
  const core = new LocalCore();

  const flowScenes = scenes.map(s => ({
    prompt: s.prompt,
    type: 'image',
    aspect_ratio: '9:16',
    max_credits: 0
  }));

  const res = await core.generate({
    project: 'scenes',
    scenes: flowScenes
  });

  console.log('Generierung eingereiht in:', res.output_dir);
  console.log('Jobs:', res.jobs.map(j => j.id));

  const targetDir = '/Users/arman/.gemini/antigravity/scratch/erklaer-reels/shorts/2026-KW47_16-11_bis_22-11/warum-darf-die-schweiz-keine-waffen-liefern/00-bildprompts/images';
  mkdirSync(targetDir, { recursive: true });

  let finished = false;
  while (!finished) {
    const waitRes = await core.wait({ job_ids: res.jobs.map(j => j.id), timeout_seconds: 30 });
    finished = waitRes.finished;

    // Check intermediate results and copy
    waitRes.jobs.forEach((job, idx) => {
      if (job.status === 'done' && job.files && job.files.length > 0) {
        const numStr = String(idx + 1).padStart(2, '0');
        const targetFile = path.join(targetDir, `Bild ${numStr}.png`);
        if (!existsSync(targetFile)) {
          copyFileSync(job.files[0], targetFile);
          console.log(`✅ Bild ${numStr}.png bereitgestellt`);
        }
      }
    });

    const doneCount = waitRes.jobs.filter(j => j.status === 'done').length;
    console.log(`Fortschritt: ${doneCount}/20 Bilder fertig (${waitRes.pacing || 'in Arbeit'})`);
  }

  console.log('🎉 Alle 20 Szenenbilder erfolgreich generiert und in 00-bildprompts/images/ abgelegt!');
  process.exit(0);
}

main().catch(err => {
  console.error('FEHLER bei Szenengenerierung:', err);
  process.exit(1);
});
