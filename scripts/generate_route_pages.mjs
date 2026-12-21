import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found');
  process.exit(1);
}
const baseHtml = fs.readFileSync(templatePath, 'utf8');

const isSocSc = process.cwd().includes('tgt-24-socsc');
const subjHi = isSocSc ? 'UP TGT सामाजिक विज्ञान 2026' : 'UP TGT गणित 2026';
const subjEn = isSocSc ? 'UP TGT Social Science 2026' : 'UP TGT Maths 2026';

const unitIds = isSocSc
  ? ['H1', 'H2', 'H3', 'G1', 'G2', 'G3', 'P1', 'P2', 'P3', 'E1', 'E2', 'E3', 'GS1', 'GS2', 'GS3']
  : ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'GS1', 'GS2', 'GS3'];

const routes = [
  {
    path: 'notes',
    title: `अध्ययन नोट्स | Study Notes — ${subjHi} (24 Dec)`,
    desc: `${subjHi} / ${subjEn} के सभी 15 उच्च-भार अध्यायों के विस्तृत नोट्स, सूत्र, ट्रैप अलर्ट व हल उदाहरण।`
  },
  ...unitIds.map((id) => ({
    path: `notes/${id}`,
    title: `${id} Study Notes — ${subjEn} | ${subjHi} (24 Dec)`,
    desc: `Unit ${id} complete study notes, key facts/formulas, negative-marking trap alerts & solved examples for ${subjEn}.`
  })),
  {
    path: 'audiobooks',
    title: `ऑडियोबुक्स | Bilingual Audiobooks — ${subjEn} (24 Dec)`,
    desc: `Listen to 15 bilingual Hindi & English audiobook chapters for ${subjEn} & General Studies.`
  },
  ...unitIds.map((id) => ({
    path: `audiobooks/${id}`,
    title: `${id} Audiobook (Hindi & English) — ${subjEn}`,
    desc: `Listen to bilingual Hindi & English audio revision track for ${id} (${subjEn} UPESSC Advt. 07/2026).`
  })),
  {
    path: 'bank',
    title: `180 प्रश्न बैंक | Question Bank — ${subjEn} (24 Dec)`,
    desc: `180 solved UPESSC ${subjEn} probable questions and PYQ archive with short tricks.`
  },
  {
    path: 'bank/probable',
    title: `120 Probable Master Questions — ${subjEn}`,
    desc: `120 high-probability model questions for 24 Dec 2026 ${subjEn} (+3 / -1).`
  },
  {
    path: 'bank/pyq',
    title: `60 Previous Year PYQ Archive — ${subjEn}`,
    desc: `60 solved previous year TGT & UPESSC GS questions for ${subjEn}.`
  },
  {
    path: 'mock',
    title: `OMR मॉक टेस्ट | Mock Test Simulator — ${subjEn}`,
    desc: `Live timed OMR mock test simulator with +3 / -1 negative marking for ${subjEn}.`
  },
  ...['full_120', 'gs_30', 'subject_90', 'pyq_60'].map((m) => ({
    path: `mock/${m}`,
    title: `Mock Test (${m}) — ${subjEn}`,
    desc: `Timed OMR mock test (${m}) with +3 / -1 negative marking for ${subjEn}.`
  })),
  {
    path: 'flashcards',
    title: `फ्लैशकार्ड्स | Flashcards — ${subjEn}`,
    desc: `Interactive formula & 2026 GK flashcards for rapid revision of ${subjEn}.`
  },
  {
    path: 'tracker',
    title: `ट्रैकर व क्लाउड सिंक | Tracker & Sync — ${subjEn}`,
    desc: `Daily countdown checklist & device-agnostic cloud progress sync for ${subjEn}.`
  },
  {
    path: 'pdfs',
    title: `ऑफलाइन PDF डाउनलोड | PDF Downloads — ${subjEn}`,
    desc: `Download print-ready A4 PDFs for ${subjEn} notes, 120 question bank, GS capsule & tracker.`
  }
];

function escapeAttr(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const r of routes) {
  const dir = path.join(distDir, r.path);
  fs.mkdirSync(dir, { recursive: true });
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(r.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeAttr(r.desc)}" />`
    );
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

// GitHub Pages SPA fallback
fs.copyFileSync(templatePath, path.join(distDir, '404.html'));
console.log(`Generated ${routes.length} static route HTML files + 404.html in ${distDir}`);
