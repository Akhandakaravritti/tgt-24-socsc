import React, { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  AlertOctagon,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Search
} from 'lucide-react';
import { GS_STUDY_MODULES } from '../data/studyNotesGS';
import { MATH_STUDY_MODULES } from '../data/studyNotesMath';
import { FormulaBox, MathText } from './MathText';

interface NotesViewProps {
  revisedUnits: string[];
  onToggleRevised: (unitId: string) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({ revisedUnits, onToggleRevised }) => {
  const { t } = useLanguage();
  const [sectionFilter, setSectionFilter] = useState<'all' | 'math' | 'gs'>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>('M3');

  const allModules = useMemo(() => [...MATH_STUDY_MODULES, ...GS_STUDY_MODULES], []);

  const filtered = useMemo(() => {
    return allModules.filter((m) => {
      if (sectionFilter !== 'all' && m.section !== sectionFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        m.titleHi.toLowerCase().includes(q) ||
        m.overview.toLowerCase().includes(q) ||
        m.concepts.some((c) => c.heading.toLowerCase().includes(q) || c.body.toLowerCase().includes(q))
      );
    });
  }, [allModules, sectionFilter, query]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <span>{t('संपूर्ण पाठ्यक्रम अध्ययन नोट्स (12 सामाजिक विज्ञान + 3 सामान्य ज्ञान इकाइयाँ)', 'Complete Syllabus Study Notes (12 Social Science + 3 GS Units)')}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {t(
                'बिना किसी संक्षिप्तिकरण (Zero Abbreviations) के विस्तृत अवधारणाएँ, KaTeX सूत्र, Trap Alerts व Hinglish शॉर्टकट्स।',
                'Detailed concepts with zero abbreviations, KaTeX formulas, negative-marking Trap Alerts & solved examples.'
              )}
            </p>
          </div>
          <div className="text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl shrink-0">
            {t('पुनरावृत्ति पूर्ण:', 'Revised:')} {revisedUnits.length} / {allModules.length}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex gap-1.5 flex-wrap">
            {[
              { id: 'all', label: 'सभी (15)' },
              { id: 'math', label: 'सामाजिक विज्ञान (12 इकाइयाँ • 90 Qs)' },
              { id: 'gs', label: 'सामान्य ज्ञान (3 इकाइयाँ • 30 Qs)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSectionFilter(tab.id as 'all' | 'math' | 'gs')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  sectionFilter === tab.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="सूत्र, प्रमेय या टॉपिक खोजें (जैसे: कैटेनरी, ऑयलर, रामसर, आइगेन, सूचकांक)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Module Accordions */}
      <div className="space-y-3">
        {filtered.map((mod) => {
          const isOpen = openId === mod.id;
          const isRevised = revisedUnits.includes(mod.id);
          return (
            <div
              key={mod.id}
              className={`rounded-2xl border bg-white shadow-sm transition ${
                isOpen ? 'border-indigo-300 ring-1 ring-indigo-100' : 'border-slate-200'
              }`}
            >
              <button
                onClick={() => setOpenId(isOpen ? '' : mod.id)}
                className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        mod.section === 'math'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {mod.section === 'math' ? 'सामाजिक विज्ञान मुख्य' : 'सामान्य ज्ञान'}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">
                      संभावित: {mod.predictedQuestions} प्रश्न ({mod.marksShare} अंक)
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                      {mod.priority}
                    </span>
                    {isRevised && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" /> तैयार
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{mod.titleHi}</h3>
                </div>
                <div className="shrink-0 mt-1 text-slate-500">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-6 space-y-5 border-t border-slate-100 pt-4">
                  {/* Mark Revised Action & Committee Focus */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-indigo-50/70 border border-indigo-200 rounded-xl p-3.5">
                    <div className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
                      <strong className="text-indigo-800">समिति की नजर (Committee Focus): </strong>
                      {mod.committeeFocus}
                    </div>
                    <button
                      onClick={() => onToggleRevised(mod.id)}
                      className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                        isRevised
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isRevised ? 'पुनरावृत्ति पूर्ण ✓' : 'अध्ययन पूर्ण चिन्हित करें'}</span>
                    </button>
                  </div>

                  {/* Overview */}
                  <p className="text-sm text-slate-700 leading-relaxed">{mod.overview}</p>

                  {/* Detailed Concepts */}
                  <div className="space-y-4">
                    {mod.concepts.map((c, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-200 bg-stone-50/60 p-4 space-y-2.5">
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">{c.heading}</h4>
                        <MathText text={c.body} className="text-xs sm:text-sm text-slate-700" />
                        {c.formulas.length > 0 && (
                          <div className="pt-1 space-y-1">
                            {c.formulas.map((f, fIdx) => (
                              <FormulaBox key={fIdx} formula={f} />
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Trap Alerts */}
                  <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-4 space-y-2">
                    <h4 className="text-sm font-bold text-rose-900 flex items-center gap-2">
                      <AlertOctagon className="w-4 h-4 text-rose-600" />
                      <span>−1/3 नेगेटिव मार्किंग Trap Alerts (यहाँ गलती होती है!)</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-rose-950">
                      {mod.trapAlerts.map((t, i) => (
                        <li key={i} className="leading-relaxed">
                          • {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solved Examples */}
                  <div className="space-y-3">
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      मानक हल किए गए उदाहरण व Hinglish शॉर्टकट्स
                    </h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                      {mod.solvedExamples.map((ex, i) => (
                        <div key={i} className="rounded-xl border border-emerald-200 bg-white p-4 space-y-2.5 shadow-xs">
                          <div className="text-xs font-bold text-indigo-700">उदाहरण {i + 1}</div>
                          <MathText text={ex.question} className="text-xs sm:text-sm font-semibold text-slate-900" />
                          <div className="border-t border-slate-100 pt-2">
                            <div className="text-[11px] font-bold text-slate-500 mb-1">संपूर्ण हल:</div>
                            <MathText text={ex.solution} className="text-xs sm:text-sm text-slate-700" />
                          </div>
                          <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 text-xs text-amber-950 flex gap-2">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <span>{ex.trick}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
