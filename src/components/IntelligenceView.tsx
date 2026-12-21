import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Brain,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ShieldAlert,
  Target,
  TrendingUp
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLocalizedIntel } from '../data/localized';

interface IntelligenceViewProps {
  subjectShortHi?: string;
  subjectShortEn?: string;
  vacancySummaryHi?: string;
  vacancySummaryEn?: string;
}

export const IntelligenceView: React.FC<IntelligenceViewProps> = ({
  subjectShortHi = 'गणित',
  subjectShortEn = 'Maths',
  vacancySummaryHi = '17,735 (गणित: 2,349)',
  vacancySummaryEn = '17,735 (Maths: 2,349)'
}) => {
  const { t } = useLanguage();
  const {
    EXAM_METADATA,
    COMMITTEE_PROFILE,
    COMMITTEE_HYPOTHESES,
    WEIGHTAGE_MATRIX
  } = useLocalizedIntel();

  const [now, setNow] = useState(() => Date.now());
  const [attempted, setAttempted] = useState(102);
  const [accuracyPct, setAccuracyPct] = useState(82);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Exam target: 24 December 2026, 09:30 AM IST (+05:30)
  const targetMs = new Date('2026-12-24T09:30:00+05:30').getTime();
  const diff = Math.max(0, targetMs - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const correctCount = Math.round((attempted * accuracyPct) / 100);
  const wrongCount = attempted - correctCount;
  const unattemptedCount = 120 - attempted;
  const netScore = correctCount * 3 - wrongCount * 1;
  const scorePct = Math.round((netScore / 360) * 1000) / 10;

  const translatePriority = (p: string) => {
    if (p === 'अति उच्च') return t('अति उच्च', 'Ultra High');
    if (p === 'उच्च') return t('उच्च', 'High');
    return t('मध्यम', 'Medium');
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner with Countdown */}
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-7 shadow-lg border border-indigo-800/60">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{EXAM_METADATA.advtNo} • {EXAM_METADATA.subjectCode}</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {t(
                `UPESSC UP TGT ${subjectShortHi} (24 दिसंबर 2026) — समिति पैटर्न व क्रैक स्ट्रेटेजी`,
                `UPESSC UP TGT ${subjectShortEn} (24 Dec 2026) — Committee Pattern & Crack Strategy`
              )}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {t(
                `नए आयोग (UPESSC प्रयागराज) ने पहली बार 30 सामान्य ज्ञान + 90 ${subjectShortHi} = 120 प्रश्न (360 अंक) और −1 अंक (1/3 ऋणात्मक अंकन) लागू किया है। बिना साक्षात्कार के 100% चयन इसी 2 घंटे की लिखित परीक्षा से होगा।`,
                `UPESSC Prayagraj introduced 30 General Studies + 90 ${subjectShortEn} = 120 MCQs (360 Marks) with −1 (1/3rd) negative marking for the first time. 100% selection is strictly based on this 2-hour OMR exam (No Interview).`
              )}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 shrink-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 mb-2">
              <CalendarClock className="w-4 h-4" />
              <span>{t('24 दिसंबर 2026 परीक्षा उल्टी गिनती', '24 Dec 2026 Exam Countdown')}</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: t('दिन', 'Days'), val: days },
                { label: t('घंटे', 'Hrs'), val: hours },
                { label: t('मिनट', 'Mins'), val: mins },
                { label: t('सेकंड', 'Secs'), val: secs }
              ].map((b) => (
                <div key={b.label} className="bg-slate-950/70 rounded-xl px-3 py-2 border border-white/10">
                  <div className="text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    {String(b.val).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] text-slate-300">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
          {[
            { k: t('कुल प्रश्न / समय', 'Questions / Time'), v: t('120 प्रश्न / 120 मिनट', '120 Qs / 120 Mins') },
            {
              k: t('अंक विभाजन', 'Marks Split'),
              v: t(`30 GS (90) + 90 ${subjectShortHi} (270)`, `30 GS (90) + 90 ${subjectShortEn} (270)`)
            },
            { k: t('अंकन एवं पेनाल्टी', 'Marking & Penalty'), v: t('+3 सही / −1 गलत (1/3)', '+3 Right / −1 Wrong (1/3)') },
            { k: t('कुल रिक्तियाँ', 'Total Vacancies'), v: t(vacancySummaryHi, vacancySummaryEn) }
          ].map((m) => (
            <div key={m.k} className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-[11px] text-slate-300">{m.k}</div>
              <div className="text-xs sm:text-sm font-bold text-amber-200 mt-0.5">{m.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Negative Marking Score Simulator */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-600" />
              <span>{t('+3 / −1 नेगेटिव मार्किंग स्कोर व सेफ-जोन सिम्युलेटर', '+3 / −1 Negative Marking Score & Safe-Zone Simulator')}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {t(
                'जाँचें कि 120 में से कितने प्रश्न हल करने और किस सटीकता पर आपका स्कोर सुरक्षित चयन क्षेत्र (260+ / 360) में रहेगा।',
                'Simulate how many attempts and accuracy % keep your net score in the safe selection zone (260+ / 360).'
              )}
            </p>
          </div>
          <span
            className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-bold ${
              netScore >= 260
                ? 'bg-emerald-100 text-emerald-800'
                : netScore >= 225
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {netScore >= 260
              ? t('शीर्ष चयन क्षेत्र (Safe Top Merit)', 'Safe Top Merit Zone')
              : netScore >= 225
              ? t('प्रतिस्पर्धी सीमावर्ती क्षेत्र (Borderline)', 'Competitive Borderline Zone')
              : t('जोखिम क्षेत्र — सटीकता बढ़ाएं', 'Risk Zone — Boost Accuracy')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>{t('कुल हल किए गए प्रश्न (Attempts)', 'Total Attempted Questions')}</span>
                <span className="text-indigo-700">{attempted} / 120</span>
              </div>
              <input
                type="range"
                min={60}
                max={120}
                value={attempted}
                onChange={(e) => setAttempted(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>{t('अनुमानित सटीकता (Accuracy %)', 'Estimated Accuracy %')}</span>
                <span className="text-emerald-700">{accuracyPct}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                value={accuracyPct}
                onChange={(e) => setAccuracyPct(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 leading-relaxed">
              <strong>{t('Expected Value नियम:', 'Expected Value Rule:')}</strong>{' '}
              {t(
                '4 विकल्पों में अंधा तुक्का (E = 0) और 50–50 (दो विकल्प काटकर अनुमान) पर E = +1.0 अंक प्रति प्रश्न मिलता है। इसलिए शुद्ध तुक्का कदापि न मारें, लेकिन 50–50 वाले प्रश्न अवश्य हल करें!',
                'Blind guessing among 4 options yields E = 0, while 50–50 guessing (2 options eliminated) yields E = +1.0 mark per question. Never blind-guess, always attempt 50–50s!'
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-4 text-center col-span-2">
              <div className="text-xs font-semibold text-indigo-700">
                {t('अंतिम अनुमानित स्कोर (360 में से)', 'Estimated Net Score (Out of 360)')}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-indigo-950 mt-1">
                {netScore} <span className="text-base font-semibold text-indigo-600">/ 360 ({scorePct}%)</span>
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
              <div className="text-xs text-emerald-700">{t('सही उत्तर (+3)', 'Correct (+3)')}</div>
              <div className="text-xl font-bold text-emerald-900">
                {correctCount} (+{correctCount * 3})
              </div>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-center">
              <div className="text-xs text-rose-700">{t('गलत उत्तर (−1)', 'Wrong (−1)')}</div>
              <div className="text-xl font-bold text-rose-900">
                {wrongCount} (−{wrongCount})
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center col-span-2">
              <span className="text-xs text-slate-600">
                {t('छोड़े गए प्रश्न:', 'Unattempted:')} <strong>{unattemptedCount}</strong> ({t('0 पेनाल्टी', '0 penalty')})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Committee Profile & 6 Hypotheses */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-4">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-600 shrink-0" />
            <span>{COMMITTEE_PROFILE.header}</span>
          </h3>
          <div className="space-y-3">
            {COMMITTEE_PROFILE.leadershipTimeline.map((item) => (
              <div key={item.period} className="border-l-2 border-indigo-500 pl-3 py-0.5">
                <div className="text-[11px] font-bold text-indigo-700">{item.period}</div>
                <div className="text-sm font-bold text-slate-900">{item.title}</div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2">
            <div className="text-xs font-bold text-slate-800">{t('पेपर-सेटिंग DNA (UPESSC 2026):', 'Paper-Setter DNA (UPESSC 2026):')}</div>
            {COMMITTEE_PROFILE.paperSetterDNA.map((line, i) => (
              <p key={i} className="text-xs text-slate-700 leading-relaxed flex gap-1.5">
                <span className="text-indigo-600 font-bold">•</span>
                <span>{line}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-indigo-600 shrink-0" />
            <span>
              {t(
                'समिति की प्रश्न-निर्माण मानसिकता: 6 सटीक लॉजिक (24 Dec 2026)',
                'Committee Paper-Setting Mindset: 6 Core Hypotheses (24 Dec 2026)'
              )}
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {COMMITTEE_HYPOTHESES.map((h) => (
              <div key={h.id} className="rounded-xl border border-slate-200 bg-stone-50/70 p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-block rounded-md bg-indigo-600 text-white text-[11px] font-bold px-2 py-0.5">
                    {h.id}
                  </span>
                  <span className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                    {t('परीक्षा रणनीति', 'Exam Strategy')}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{h.title}</h4>
                <div className="text-xs font-semibold text-indigo-700">{h.subtitle}</div>
                <p className="text-xs text-slate-700 leading-relaxed">{h.reasoning}</p>
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs text-emerald-900 font-medium">
                  <strong>Action:</strong> {h.actionRule}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weightage Matrix */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <span>
              {t(
                'इकाई-वार भारांक तुलना: 2016 व 2021 PYQ बनाम 24 दिसंबर 2026 अनुमान (120 प्रश्न)',
                'Unit-Wise Weightage Comparison: 2016 & 2021 PYQ vs 24 Dec 2026 Projection (120 Qs)'
              )}
            </span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            {t(
              `पिछले 125-प्रश्न पैटर्न से नए 30 GS + 90 ${subjectShortHi} = 120-प्रश्न मॉडल का सटीक रूपांतरण।`,
              `Exact calibration from the old 125-question pattern to the new 30 GS + 90 ${subjectShortEn} = 120-question model.`
            )}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-2.5 rounded-tl-lg">{t('इकाई (Unit)', 'Unit')}</th>
                <th className="p-2.5 text-center">2016 PYQ</th>
                <th className="p-2.5 text-center">2021 PYQ</th>
                <th className="p-2.5 text-center bg-indigo-800">{t('2026 संभावित Qs', '2026 Projected Qs')}</th>
                <th className="p-2.5 text-center">{t('अंक', 'Marks')}</th>
                <th className="p-2.5 text-center">{t('प्राथमिकता', 'Priority')}</th>
                <th className="p-2.5 rounded-tr-lg">{t('समिति का मुख्य फोकस', 'Committee Focus')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {WEIGHTAGE_MATRIX.map((row) => (
                <tr key={row.unitId} className="hover:bg-indigo-50/40">
                  <td className="p-2.5 font-semibold text-slate-900">{row.unitName}</td>
                  <td className="p-2.5 text-center text-slate-600">{row.pyq2016Count}</td>
                  <td className="p-2.5 text-center text-slate-600">{row.pyq2021Count}</td>
                  <td className="p-2.5 text-center font-extrabold text-indigo-700 bg-indigo-50/60">
                    {row.predicted2026}
                  </td>
                  <td className="p-2.5 text-center font-bold text-slate-800">{row.marks2026}</td>
                  <td className="p-2.5 text-center">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        row.priority === 'अति उच्च'
                          ? 'bg-rose-100 text-rose-800'
                          : row.priority === 'उच्च'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {translatePriority(row.priority)}
                    </span>
                  </td>
                  <td className="p-2.5 text-xs text-slate-700 min-w-[220px]">{row.committeeReason}</td>
                </tr>
              ))}
              <tr className="bg-slate-100 font-extrabold text-slate-950">
                <td className="p-3">{t(`कुल योग (30 GS + 90 ${subjectShortHi})`, `Grand Total (30 GS + 90 ${subjectShortEn})`)}</td>
                <td className="p-3 text-center">125</td>
                <td className="p-3 text-center">125</td>
                <td className="p-3 text-center text-indigo-800">{t('120 प्रश्न', '120 Qs')}</td>
                <td className="p-3 text-center">{t('360 अंक', '360 Marks')}</td>
                <td className="p-3 text-center">—</td>
                <td className="p-3 text-xs font-semibold">{t('बिना साक्षात्कार 100% लिखित मेरिट', '100% Written Merit (No Interview)')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* OMR & Tie-Breaker Rules */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <span>{t('आधिकारिक OMR व परीक्षा कक्ष नियम (विज्ञापन 07/2026)', 'Official OMR & Exam Hall Rules (Advt. 07/2026)')}</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {EXAM_METADATA.omrRules.map((rule, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" />
            <span>{t('समान अंक आने पर टाई-ब्रेकर वरीयता व महत्वपूर्ण तिथियाँ', 'Tie-Breaker Rules & Key Exam Dates')}</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {EXAM_METADATA.tieBreaker.map((rule, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-bold text-indigo-600">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-950 space-y-1">
            <div><strong>{t('परीक्षा शहर पर्ची:', 'Exam City Slip:')}</strong> {EXAM_METADATA.citySlipDate}</div>
            <div><strong>{t('प्रवेश पत्र:', 'Admit Card:')}</strong> {EXAM_METADATA.admitCardDate}</div>
            <div><strong>{t('परीक्षा तिथियाँ:', 'Exam Dates:')}</strong> {EXAM_METADATA.examDates}</div>
          </div>
        </div>
      </section>
    </div>
  );
};
