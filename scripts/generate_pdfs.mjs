import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import katex from 'katex';

const cwd = process.cwd();
const outDir = path.join(cwd, 'public', 'pdfs');
fs.mkdirSync(outDir, { recursive: true });

// Bundle TS data modules using esbuild so Node can import them directly
const tmpEntry = '/tmp/tgt_pdf_data_entry.ts';
const tmpBundle = '/tmp/tgt_pdf_data_bundle.mjs';
fs.writeFileSync(
  tmpEntry,
  `
export { EXAM_METADATA, COMMITTEE_PROFILE, COMMITTEE_HYPOTHESES, WEIGHTAGE_MATRIX } from '${cwd}/src/data/examIntelligence.ts';
export { MATH_STUDY_MODULES } from '${cwd}/src/data/studyNotesMath.ts';
export { GS_STUDY_MODULES } from '${cwd}/src/data/studyNotesGS.ts';
export { ALL_QUESTIONS, MASTER_PROBABLE_PAPER, PYQ_ARCHIVE } from '${cwd}/src/data/questionBank.ts';
export { FLASHCARDS } from '${cwd}/src/data/flashcards.ts';
export { SEVEN_DAY_PLAN } from '${cwd}/src/data/revisionPlan.ts';
`
);

execFileSync(path.join(cwd, 'node_modules/.bin/esbuild'), [
  tmpEntry,
  '--bundle',
  '--format=esm',
  `--outfile=${tmpBundle}`
]);

const data = await import(tmpBundle);
const katexCssPath = path.join(cwd, 'node_modules', 'katex', 'dist', 'katex.min.css');
const katexFontDir = path.join(cwd, 'node_modules', 'katex', 'dist', 'fonts');
const katexCss = fs
  .readFileSync(katexCssPath, 'utf8')
  .replaceAll('url(fonts/', `url(file://${katexFontDir}/`);

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderBold(str) {
  return escapeHtml(str).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function renderMathTextHtml(text) {
  const lines = String(text).split('\n');
  return lines
    .map((line) => {
      let out = '';
      let i = 0;
      let buf = '';
      while (i < line.length) {
        if (line[i] === '\\' && line[i + 1] === '$') {
          buf += '$';
          i += 2;
          continue;
        }
        if (line[i] === '$' && line[i + 1] === '$') {
          const end = line.indexOf('$$', i + 2);
          if (end !== -1) {
            if (buf) {
              out += renderBold(buf);
              buf = '';
            }
            out += `<div class="math-block">${katex.renderToString(line.slice(i + 2, end).trim(), {
              displayMode: true,
              throwOnError: false,
              strict: false
            })}</div>`;
            i = end + 2;
            continue;
          }
        }
        if (line[i] === '$') {
          let end = i + 1;
          while (end < line.length) {
            if (line[end] === '\\' && line[end + 1] === '$') {
              end += 2;
              continue;
            }
            if (line[end] === '$') break;
            end++;
          }
          if (end < line.length) {
            if (buf) {
              out += renderBold(buf);
              buf = '';
            }
            out += katex.renderToString(line.slice(i + 1, end).trim(), {
              displayMode: false,
              throwOnError: false,
              strict: false
            });
            i = end + 1;
            continue;
          }
        }
        buf += line[i];
        i++;
      }
      if (buf) out += renderBold(buf);
      return out;
    })
    .join('<br/>');
}

function renderFormulaBox(formula) {
  return `<div class="formula-box">${katex.renderToString(formula, {
    displayMode: true,
    throwOnError: false,
    strict: false
  })}</div>`;
}

function wrapDocument(title, subtitle, bodyHtml) {
  return `<!doctype html>
<html lang="hi">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  ${katexCss}
  @page {
    size: A4;
    margin: 13mm 11mm 14mm 11mm;
  }
  body {
    font-family: 'Noto Sans Devanagari', 'IBM Plex Sans Devanagari', sans-serif;
    font-size: 10.5pt;
    line-height: 1.55;
    color: #0f172a;
    margin: 0;
  }
  .cover-banner {
    background: linear-gradient(135deg, #0f172a, #1e1b4b);
    color: #ffffff;
    padding: 16px 20px;
    border-radius: 10px;
    margin-bottom: 16px;
  }
  .cover-banner .tag {
    font-size: 8.5pt;
    color: #fcd34d;
    font-weight: 700;
    margin-bottom: 4px;
  }
  .cover-banner h1 {
    font-size: 16pt;
    margin: 0 0 6px 0;
    line-height: 1.3;
  }
  .cover-banner p {
    font-size: 9.5pt;
    margin: 0;
    color: #cbd5e1;
  }
  .unit-card {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 12px 14px;
    margin-bottom: 14px;
  }
  .unit-header {
    border-bottom: 2px solid #4338ca;
    padding-bottom: 6px;
    margin-bottom: 10px;
  }
  .unit-header h2 {
    font-size: 13pt;
    color: #1e1b4b;
    margin: 0 0 3px 0;
  }
  .unit-meta {
    font-size: 8.5pt;
    color: #475569;
    font-weight: 700;
  }
  .focus-box {
    background: #eef2ff;
    border-left: 3px solid #4f46e5;
    padding: 7px 10px;
    margin: 8px 0;
    font-size: 9.5pt;
  }
  .concept-box {
    background: #fafaf9;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 8px 10px;
    margin-bottom: 8px;
    break-inside: avoid;
  }
  .concept-box h3 {
    font-size: 10.5pt;
    margin: 0 0 4px 0;
    color: #0f172a;
  }
  .formula-box {
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 5px;
    padding: 4px 8px;
    margin: 5px 0;
    overflow-x: auto;
  }
  .trap-box {
    background: #fff1f2;
    border: 1px solid #fecdd3;
    border-radius: 6px;
    padding: 8px 10px;
    margin: 8px 0;
    font-size: 9.5pt;
    break-inside: avoid;
  }
  .trap-box h4 {
    margin: 0 0 4px 0;
    color: #9f1239;
    font-size: 10pt;
  }
  .ex-box {
    background: #ffffff;
    border: 1px solid #a7f3d0;
    border-radius: 6px;
    padding: 8px 10px;
    margin-bottom: 8px;
    break-inside: avoid;
  }
  .trick-line {
    background: #fffbeb;
    border: 1px solid #fde68a;
    border-radius: 4px;
    padding: 4px 8px;
    margin-top: 5px;
    font-size: 9pt;
    color: #78350f;
  }
  .q-card {
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 9px 11px;
    margin-bottom: 10px;
    break-inside: avoid;
  }
  .q-meta {
    font-size: 8.5pt;
    color: #3730a3;
    font-weight: 700;
    margin-bottom: 4px;
  }
  .q-stem {
    font-weight: 600;
    margin-bottom: 6px;
  }
  .opts-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 12px;
    font-size: 9.5pt;
    margin-bottom: 6px;
  }
  .sol-box {
    background: #f8fafc;
    border-top: 1px dashed #cbd5e1;
    padding-top: 5px;
    font-size: 9pt;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9pt;
    margin: 10px 0;
  }
  th, td {
    border: 1px solid #cbd5e1;
    padding: 5px 7px;
    text-align: left;
  }
  th {
    background: #0f172a;
    color: #ffffff;
  }
  .katex { font-size: 0.96em; }
  .katex-display { margin: 0.35em 0; }
  .page-break { page-break-before: always; }
</style>
</head>
<body>
  <div class="cover-banner">
    <div class="tag">UPESSC प्रयागराज • विज्ञापन संख्या 07/2026 • परीक्षा तिथि: 24 दिसंबर 2026</div>
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(subtitle)}</p>
  </div>
  ${bodyHtml}
</body>
</html>`;
}

function renderModulesHtml(modules) {
  return modules
    .map((m) => {
      const conceptsHtml = m.concepts
        .map(
          (c) => `
        <div class="concept-box">
          <h3>${escapeHtml(c.heading)}</h3>
          <div>${renderMathTextHtml(c.body)}</div>
          ${c.formulas.map(renderFormulaBox).join('')}
        </div>`
        )
        .join('');

      const trapsHtml = `
        <div class="trap-box">
          <h4>−1/3 नेगेटिव मार्किंग Trap Alerts:</h4>
          <ul style="margin:0; padding-left:16px;">
            ${m.trapAlerts.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>`;

      const exHtml = m.solvedExamples
        .map(
          (ex, i) => `
        <div class="ex-box">
          <div style="font-weight:700; color:#1e40af; font-size:9pt;">उदाहरण ${i + 1}:</div>
          <div style="font-weight:600; margin-bottom:4px;">${renderMathTextHtml(ex.question)}</div>
          <div>${renderMathTextHtml(ex.solution)}</div>
          <div class="trick-line">${escapeHtml(ex.trick)}</div>
        </div>`
        )
        .join('');

      return `
      <div class="unit-card">
        <div class="unit-header">
          <h2>${escapeHtml(m.titleHi)}</h2>
          <div class="unit-meta">संभावित भार: ${m.predictedQuestions} प्रश्न (${m.marksShare} अंक) | प्राथमिकता: ${escapeHtml(m.priority)}</div>
        </div>
        <div class="focus-box"><strong>समिति फोकस:</strong> ${escapeHtml(m.committeeFocus)}</div>
        <p style="margin:6px 0 8px 0;">${escapeHtml(m.overview)}</p>
        ${conceptsHtml}
        ${trapsHtml}
        ${exHtml}
      </div>`;
    })
    .join('');
}

function renderQuestionsHtml(questions) {
  const labels = ['A', 'B', 'C', 'D'];
  return questions
    .map(
      (q) => `
    <div class="q-card">
      <div class="q-meta">${escapeHtml(q.code)} • ${escapeHtml(q.unitId)}: ${escapeHtml(q.unitName)} • ${escapeHtml(q.sourceTag)} • [${escapeHtml(q.difficulty)}]</div>
      <div class="q-stem">${renderMathTextHtml(q.question)}</div>
      <div class="opts-grid">
        ${q.options.map((opt, idx) => `<div><strong>(${labels[idx]})</strong> ${renderMathTextHtml(opt)}</div>`).join('')}
      </div>
      <div class="sol-box">
        <div><strong>उत्तर: (${labels[q.correctIndex]})</strong> | <em>समिति लॉजिक:</em> ${escapeHtml(q.committeeLogic)}</div>
        <div style="margin-top:3px;">${renderMathTextHtml(q.solution)}</div>
        <div class="trick-line">${escapeHtml(q.hinglishTrick)}</div>
      </div>
    </div>`
    )
    .join('');
}

// PDF 1: Maths Complete Notes (M1 - M12)
const pdf1Html = wrapDocument(
  'UP TGT सामाजिक विज्ञान (इतिहास, भूगोल, नागरिक शास्त्र, अर्थशास्त्र) — संपूर्ण पाठ्यक्रम अध्ययन नोट्स',
  'सभी 12 इकाइयों (90 प्रश्न / 270 अंक) के विस्तृत सिद्धांत, KaTeX सूत्र, −1/3 Trap Alerts और हल किए गए उदाहरण',
  renderModulesHtml(data.MATH_STUDY_MODULES)
);

// PDF 2: GS 30-Question Capsule (GS1 - GS3)
const pdf2Html = wrapDocument(
  'UPESSC UP TGT 2026 — अनिवार्य सामान्य ज्ञान (30 प्रश्न / 90 अंक) महा-कैप्सूल',
  '2026 समसामयिकी (UP बजट 2026-27, 14 रामसर स्थल, पद्म/नोबेल 2026, एशियन गेम्स), संविधान-शिक्षा कानून एवं ICT',
  renderModulesHtml(data.GS_STUDY_MODULES)
);

// PDF 3: 180 Questions (120 Probable + 60 PYQ)
const answerKeyRows = data.ALL_QUESTIONS.map(
  (q) => `<tr><td>${q.code}</td><td>${q.unitId}</td><td><strong>${['A', 'B', 'C', 'D'][q.correctIndex]}</strong></td><td>${escapeHtml(q.sourceTag)}</td></tr>`
).join('');

const pdf3Html = wrapDocument(
  '24 दिसंबर 2026 संभावित 120-प्रश्न मास्टर पेपर + 60 PYQ बैंक (संपूर्ण हल)',
  'MP-001 से MP-120 (30 GS + 90 सामाजिक विज्ञान मॉडल पेपर) तथा PYQ-001 से PYQ-060 तक प्रत्येक प्रश्न का विस्तृत समाधान व Hinglish ट्रिक',
  `
  <h2 style="color:#1e1b4b; border-bottom:2px solid #4338ca; padding-bottom:4px;">भाग 1: 24 दिसंबर 2026 संभावित मास्टर पेपर (MP-001 से MP-120)</h2>
  ${renderQuestionsHtml(data.MASTER_PROBABLE_PAPER)}
  <div class="page-break"></div>
  <h2 style="color:#1e1b4b; border-bottom:2px solid #4338ca; padding-bottom:4px;">भाग 2: विगत वर्षों के उच्च-आवृत्ति PYQ प्रश्न (PYQ-001 से PYQ-060)</h2>
  ${renderQuestionsHtml(data.PYQ_ARCHIVE)}
  <div class="page-break"></div>
  <h2 style="color:#1e1b4b;">त्वरित उत्तर कुंजी (Quick Answer Key — सभी 180 प्रश्न)</h2>
  <table>
    <thead><tr><th>कोड</th><th>इकाई</th><th>सही विकल्प</th><th>स्रोत / पैटर्न</th></tr></thead>
    <tbody>${answerKeyRows}</tbody>
  </table>
  `
);

// PDF 4: Formula Sheet + Committee Logic + 7-Day Tracker
const matrixRows = data.WEIGHTAGE_MATRIX.map(
  (r) =>
    `<tr><td>${escapeHtml(r.unitName)}</td><td style="text-align:center">${escapeHtml(r.pyq2021Count)}</td><td style="text-align:center"><strong>${r.predicted2026}</strong></td><td style="text-align:center">${r.marks2026}</td><td>${escapeHtml(r.committeeReason)}</td></tr>`
).join('');

const cardsHtml = data.FLASHCARDS.map(
  (fc) => `
  <div class="concept-box">
    <div style="font-size:8.5pt; color:#4338ca; font-weight:700;">${fc.id} • ${fc.unitId} (${escapeHtml(fc.category)})</div>
    <div style="font-weight:700; margin:2px 0;">${renderMathTextHtml(fc.front)}</div>
    <div>${renderMathTextHtml(fc.back)}</div>
    <div class="trick-line"><strong>Trap Alert:</strong> ${escapeHtml(fc.trapNote)}</div>
  </div>`
).join('');

const planHtml = data.SEVEN_DAY_PLAN.map(
  (d) => `
  <div class="unit-card" style="break-inside:avoid;">
    <div class="unit-header">
      <h2>${escapeHtml(d.dateLabel)} — ${escapeHtml(d.theme)}</h2>
      <div class="unit-meta">${escapeHtml(d.goalSummary)}</div>
    </div>
    <ul style="margin:0; padding-left:16px;">
      ${d.tasks.map((t) => `<li><strong>[${escapeHtml(t.timeBlock)}] ${escapeHtml(t.title)}:</strong> ${escapeHtml(t.detail)}</li>`).join('')}
    </ul>
  </div>`
).join('');

const hypothesesHtml = data.COMMITTEE_HYPOTHESES.map(
  (h) => `
  <div class="focus-box" style="break-inside:avoid;">
    <div><strong>${h.id}: ${escapeHtml(h.title)}</strong> (${escapeHtml(h.subtitle)})</div>
    <div style="margin-top:2px;">${escapeHtml(h.reasoning)}</div>
    <div style="margin-top:3px; color:#065f46;"><strong>Action:</strong> ${escapeHtml(h.actionRule)}</div>
  </div>`
).join('');

const pdf4Html = wrapDocument(
  'अंतिम 48 घंटे सूत्र महा-शीट, समिति पैटर्न लॉजिक व 7-दिवसीय वार-रूम ट्रैकर',
  'UPESSC 07/2026 समिति मानसिकता, 120-प्रश्न भारांक तालिका, 56 फ्लैशकार्ड सूत्र सारणी व 17–24 दिसंबर दैनिक कार्य-योजना',
  `
  <h2 style="color:#1e1b4b; border-bottom:2px solid #4338ca; padding-bottom:4px;">1. UPESSC 2026 समिति प्रोफ़ाइल एवं 6 पेपर-सेटिंग लॉजिक</h2>
  ${hypothesesHtml}
  <h2 style="color:#1e1b4b; border-bottom:2px solid #4338ca; padding-bottom:4px;">2. इकाई-वार भारांक तालिका (कुल 120 प्रश्न / 360 अंक)</h2>
  <table>
    <thead><tr><th>इकाई</th><th>2021 PYQ</th><th>2026 अनुमान</th><th>अंक</th><th>समिति फोकस</th></tr></thead>
    <tbody>${matrixRows}</tbody>
  </table>
  <div class="page-break"></div>
  <h2 style="color:#1e1b4b; border-bottom:2px solid #4338ca; padding-bottom:4px;">3. 7-दिवसीय वार-रूम रिवीजन ट्रैकर (17–24 दिसंबर 2026)</h2>
  ${planHtml}
  <div class="page-break"></div>
  <h2 style="color:#1e1b4b; border-bottom:2px solid #4338ca; padding-bottom:4px;">4. संपूर्ण सूत्र व 2026 GK महा-फ्लैशकार्ड शीट (${data.FLASHCARDS.length} कार्ड्स)</h2>
  ${cardsHtml}
  `
);

const chromeBin =
  '/home/shri-ram/.cache/ms-playwright/chromium_headless_shell-1223/chrome-headless-shell-linux64/chrome-headless-shell';

const jobs = [
  { name: 'UP-TGT-2026-SocSc-Complete-Notes-Hindi.pdf', html: pdf1Html },
  { name: 'UP-TGT-2026-GS-30Q-2026-Current-Affairs-Hindi.pdf', html: pdf2Html },
  { name: 'UP-TGT-2026-SocSc-120Q-Probable-Mock-And-PYQ-Bank-Hindi.pdf', html: pdf3Html },
  { name: 'UP-TGT-2026-SocSc-Formula-Sheet-And-Tracker.pdf', html: pdf4Html }
];

for (const job of jobs) {
  const htmlPath = `/tmp/${job.name}.html`;
  const pdfPath = path.join(outDir, job.name);
  fs.writeFileSync(htmlPath, job.html, 'utf8');
  execFileSync(chromeBin, [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdfPath}`,
    `file://${htmlPath}`
  ]);
  const sizeKb = Math.round(fs.statSync(pdfPath).size / 1024);
  console.log(`Generated ${job.name} (${sizeKb} KB)`);
}
