import React from 'react';
import { Download, FileCheck2, FileText, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getBasePath } from '../utils/router';

const PDF_PACKS = [
  {
    file: 'UP-TGT-2026-SocSc-Complete-Notes-Hindi.pdf',
    titleHi: '1. सामाजिक विज्ञान संपूर्ण अध्ययन नोट्स (इतिहास, भूगोल, नागरिक शास्त्र, अर्थशास्त्र)',
    titleEn: '1. Complete Social Science Study Notes (History, Geography, Civics, Economics)',
    descHi:
      'सभी 12 इकाइयों (H1–H3, G1–G3, P1–P3, E1–E3) के विस्तृत सिद्धांत, कालानुक्रम, संवैधानिक अनुच्छेद, चिंतक, भूगोल मानचित्र तथ्य, अर्थशास्त्र सूत्र व Trap Alerts।',
    descEn:
      'Detailed concepts, chronologies, constitutional articles, thinkers, geography map facts, economics formulas & Trap Alerts across all 12 units (H1–H3, G1–G3, P1–P3, E1–E3).',
    badgeHi: 'सामाजिक विज्ञान 90 प्रश्न (270 अंक) संपूर्ण कवरेज',
    badgeEn: 'Full Social Science 90 Qs (270 Marks) Coverage'
  },
  {
    file: 'UP-TGT-2026-GS-30Q-2026-Current-Affairs-Hindi.pdf',
    titleHi: '2. सामान्य ज्ञान (GS) 30-प्रश्न महा-कैप्सूल (2026 करंट अफेयर्स + UP विशेष + ICT)',
    titleEn: '2. General Studies (GS) 30-Question Mega Capsule (2026 Current Affairs + UP Special + ICT)',
    descHi:
      'UP बजट 2026-27, केंद्रीय बजट 2026-27, UP के 14 रामसर स्थल (अक्टूबर 2026), पद्म व नोबेल 2026, एशियन गेम्स व T20 विश्व कप 2026, अनुच्छेद 21A/RTE/NEP 2020 और ICT।',
    descEn:
      'UP Budget 2026-27, Union Budget 2026-27, 14 UP Ramsar sites (Oct 2026), Padma & Nobel 2026, Asian Games & T20 World Cup 2026, Articles 21A/RTE/NEP 2020 & ICT.',
    badgeHi: 'अनिवार्य GS 30 प्रश्न (90 अंक) कैप्सूल',
    badgeEn: 'Compulsory GS 30 Qs (90 Marks) Capsule'
  },
  {
    file: 'UP-TGT-2026-SocSc-120Q-Probable-Mock-And-PYQ-Bank-Hindi.pdf',
    titleHi: '3. 24 दिसंबर 120-प्रश्न संभावित मास्टर पेपर + 60 PYQ हल सहित PDF',
    titleEn: '3. 24 Dec 120-Question Probable Master Paper + 60 Solved PYQs PDF',
    descHi:
      'कुल 180 बहुविकल्पीय प्रश्न (120 संभावित मॉडल पेपर + 60 विगत वर्षों के UP TGT / LT Grade / UPESSC GS प्रश्न) — प्रत्येक प्रश्न के साथ उत्तर कुंजी, चरणबद्ध हल व Hinglish ट्रिक।',
    descEn:
      'Total 180 MCQs (120 Probable Model Paper + 60 Previous Year UP TGT / LT Grade / UPESSC GS questions) with answer keys, step-by-step solutions & short tricks.',
    badgeHi: '180 प्रश्न + संपूर्ण हल + OMR उत्तर कुंजी',
    badgeEn: '180 Qs + Full Solutions + OMR Answer Key'
  },
  {
    file: 'UP-TGT-2026-SocSc-Formula-Sheet-And-Tracker.pdf',
    titleHi: '4. अंतिम 48 घंटे महा-शीट, समिति विश्लेषण व वार-रूम ट्रैकर PDF',
    titleEn: '4. Final 48-Hour Mega-Sheet, Committee Analysis & War-Room Tracker PDF',
    descHi:
      'प्रिंट निकालकर मेज़ पर रखने योग्य कन्फ्यूजन-मुक्त सारणी, UPESSC 2026 समिति लॉजिक, 20 फ्लैशकार्ड्स और दैनिक चेकलिस्ट।',
    descEn:
      'Print-ready desk summary sheet, UPESSC 2026 committee logics, 20 high-yield flashcards & daily exam countdown checklist.',
    badgeHi: 'रिवीजन महा-शीट + परीक्षा हॉल चेकलिस्ट',
    badgeEn: 'Revision Mega-Sheet + Exam Hall Checklist'
  }
];

export const PdfsView: React.FC = () => {
  const { lang, t } = useLanguage();
  const base = getBasePath();
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950 to-slate-900 text-white p-5 sm:p-6 shadow-md">
        <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
          <FileText className="w-6 h-6 text-amber-300" />
          <span>
            {t(
              'प्रिंट-योग्य ऑफलाइन PDF डाउनलोड केंद्र (सामाजिक विज्ञान + GS)',
              'Printable Offline PDF Download Center (Social Science + GS)'
            )}
          </span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed max-w-3xl">
          {t(
            'ये सभी PDF फाइलें उच्च-गुणवत्ता वाले देवनागरी टाइपोग्राफी के साथ तैयार की गई हैं ताकि आप बिना इंटरनेट के मोबाइल पर पढ़ सकें या प्रिंट निकाल सकें।',
            'All PDFs are cleanly typeset for offline mobile study and instant A4 printing.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PDF_PACKS.map((pdf) => {
          const pdfUrl = `${base}/pdfs/${pdf.file}`;
          return (
            <div
              key={pdf.file}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-300 transition"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 text-[11px] font-bold">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? pdf.badgeHi : pdf.badgeEn}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  {lang === 'hi' ? pdf.titleHi : pdf.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'hi' ? pdf.descHi : pdf.descEn}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-slate-100">
                <a
                  href={pdfUrl}
                  download={pdf.file}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm py-2.5 px-4 transition"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('PDF डाउनलोड करें', 'Download PDF')}</span>
                </a>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm py-2.5 px-3.5 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t('खोलें / प्रिंट', 'Open / Print')}</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
