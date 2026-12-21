import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Filter,
  HelpCircle,
  Lightbulb,
  Search,
  Sparkles,
  XCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLocalizedIntel, useLocalizedQuestions } from '../data/localized';
import { buildUrl } from '../utils/router';
import { MathText } from './MathText';

interface QuestionBankViewProps {
  initialFilter?: string;
  onFilterRoute?: (filter?: string) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  initialFilter,
  onFilterRoute
}) => {
  const { t } = useLanguage();
  const { ALL_QUESTIONS } = useLocalizedQuestions();
  const { WEIGHTAGE_MATRIX } = useLocalizedIntel();

  const [setType, setSetType] = useState<'all' | 'probable_master' | 'pyq_archive'>(() => {
    if (initialFilter === 'pyq') return 'pyq_archive';
    if (initialFilter === 'all') return 'all';
    return 'probable_master';
  });
  const [section, setSection] = useState<'all' | 'math' | 'gs'>(() => {
    if (initialFilter === 'gs') return 'gs';
    if (initialFilter === 'subject') return 'math';
    return 'all';
  });
  const [unitFilter, setUnitFilter] = useState<string>('ALL');
  const [diffFilter, setDiffFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [page, setPage] = useState(1);
  const perPage = 15;

  useEffect(() => {
    if (!initialFilter) return;
    if (initialFilter === 'pyq') {
      setSetType('pyq_archive');
      setSection('all');
    } else if (initialFilter === 'probable') {
      setSetType('probable_master');
      setSection('all');
    } else if (initialFilter === 'gs') {
      setSetType('all');
      setSection('gs');
    } else if (initialFilter === 'subject') {
      setSetType('all');
      setSection('math');
    } else if (initialFilter === 'all') {
      setSetType('all');
      setSection('all');
    }
    setPage(1);
  }, [initialFilter]);

  const filtered = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (setType !== 'all' && q.setType !== setType) return false;
      if (section !== 'all' && q.section !== section) return false;
      if (unitFilter !== 'ALL' && q.unitId !== unitFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (search.trim()) {
        const s = search.toLowerCase();
        return (
          q.question.toLowerCase().includes(s) ||
          q.unitName.toLowerCase().includes(s) ||
          q.solution.toLowerCase().includes(s) ||
          q.code.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [ALL_QUESTIONS, setType, section, unitFilter, diffFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const handleSelectOption = (qid: number, idx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qid]: idx }));
    setRevealedSolutions((prev) => ({ ...prev, [qid]: true }));
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  const translateDifficulty = (d: string) => {
    if (d.includes('कठिन')) return t('कठिन / ट्रिकी (Tricky)', 'Tricky');
    if (d.includes('मध्यम')) return t('मध्यम (Moderate)', 'Moderate');
    return t('आसान (Easy)', 'Easy');
  };

  const setTabs: Array<{ id: 'probable_master' | 'pyq_archive' | 'all'; route: string; label: string }> = [
    { id: 'probable_master', route: 'probable', label: t('24 Dec संभावित मास्टर सेट (120 Qs)', '24 Dec Probable Master Set (120 Qs)') },
    { id: 'pyq_archive', route: 'pyq', label: t('विगत वर्ष PYQ आर्काइव (60 Qs)', 'Previous Year PYQ Archive (60 Qs)') },
    { id: 'all', route: 'all', label: t('संपूर्ण बैंक (180 Qs)', 'Complete Bank (180 Qs)') }
  ];

  return (
    <div className="space-y-5">
      {/* Filter Header */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span>
                {t(
                  '180 संभावित व PYQ प्रश्न बैंक (पूर्ण हल व Hinglish ट्रिक्स सहित)',
                  '180 Probable & PYQ Question Bank (Full Solutions & Short Tricks)'
                )}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {t(
                '120 मास्टर संभावित प्रश्न (24 Dec मॉडल पेपर) + 60 विगत वर्षों (UP TGT 2011–2021 व UPESSC GS) प्रश्न।',
                '120 Master Probable Questions (24 Dec Model Paper) + 60 Previous Year Questions (UP TGT 2011–2021 & UPESSC GS).'
              )}
            </p>
          </div>
          <div className="text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 px-3 py-1.5 rounded-xl shrink-0">
            {t(`प्रदर्शित: ${filtered.length} प्रश्न`, `Showing: ${filtered.length} Qs`)}
          </div>
        </div>

        {/* Set Type Tabs (Real URLs for multi-tab) */}
        <div className="flex flex-wrap gap-2">
          {setTabs.map((tb) => (
            <a
              key={tb.id}
              href={buildUrl('bank', tb.route)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                e.preventDefault();
                setSetType(tb.id);
                setPage(1);
                onFilterRoute?.(tb.route);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                setType === tb.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tb.label}
            </a>
          ))}
        </div>

        {/* Secondary Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t('खोजें (कैटेनरी, शंकु, ऑयलर, बजट)...', 'Search (catenary, cone, Euler, budget)...')}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            value={section}
            onChange={(e) => {
              setSection(e.target.value as 'all' | 'math' | 'gs');
              setUnitFilter('ALL');
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white"
          >
            <option value="all">{t('सभी खंड (विषय + सामान्य ज्ञान)', 'All Sections (Subject + GS)')}</option>
            <option value="math">{t('केवल मुख्य विषय (135 प्रश्न)', 'Main Subject Only (135 Qs)')}</option>
            <option value="gs">{t('केवल सामान्य ज्ञान (45 प्रश्न)', 'General Studies Only (45 Qs)')}</option>
          </select>

          <select
            value={unitFilter}
            onChange={(e) => {
              setUnitFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white"
          >
            <option value="ALL">{t('सभी इकाइयाँ (15 Units)', 'All 15 Units')}</option>
            {WEIGHTAGE_MATRIX.filter((u) => section === 'all' || u.section === section).map((u) => (
              <option key={u.unitId} value={u.unitId}>
                {u.unitName}
              </option>
            ))}
          </select>

          <select
            value={diffFilter}
            onChange={(e) => {
              setDiffFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white"
          >
            <option value="ALL">{t('सभी कठिनाई स्तर', 'All Difficulty Levels')}</option>
            <option value="आसान (Easy)">{t('आसान (Easy)', 'Easy')}</option>
            <option value="मध्यम (Moderate)">{t('मध्यम (Moderate)', 'Moderate')}</option>
            <option value="कठिन / ट्रिकी (Tricky)">{t('कठिन / ट्रिकी (Tricky)', 'Tricky')}</option>
          </select>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {visible.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
            <Filter className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            {t(
              'चुने गए फ़िल्टर के अनुसार कोई प्रश्न नहीं मिला। कृपया फ़िल्टर बदलें।',
              'No questions matched the selected filters. Please adjust filters.'
            )}
          </div>
        ) : (
          visible.map((q) => {
            const chosen = selectedAnswers[q.id];
            const isRevealed = Boolean(revealedSolutions[q.id]);

            return (
              <article key={q.id} className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-bold">
                      {q.code}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                        q.section === 'math'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {q.unitId}: {q.unitName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900">
                      {q.sourceTag}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        q.difficulty.includes('कठिन')
                          ? 'bg-rose-100 text-rose-800'
                          : q.difficulty.includes('मध्यम')
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {translateDifficulty(q.difficulty)}
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      setRevealedSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                  >
                    {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>{isRevealed ? t('हल छिपाएं', 'Hide Solution') : t('उत्तर व हल देखें', 'Show Answer & Solution')}</span>
                  </button>
                </div>

                {/* Question Body */}
                <MathText text={q.question} className="text-sm sm:text-base font-semibold text-slate-950" />

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const isSelected = chosen === idx;
                    const isCorrect = idx === q.correctIndex;
                    let cls = 'border-slate-200 bg-stone-50 hover:bg-indigo-50/60 hover:border-indigo-300';
                    if (isRevealed) {
                      if (isCorrect) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-300';
                      } else if (isSelected && !isCorrect) {
                        cls = 'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-300';
                      } else {
                        cls = 'border-slate-200 bg-slate-50 opacity-75';
                      }
                    } else if (isSelected) {
                      cls = 'border-indigo-600 bg-indigo-50';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(q.id, idx)}
                        className={`text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition flex items-start gap-2.5 cursor-pointer ${cls}`}
                      >
                        <span className="shrink-0 w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-800 mt-0.5">
                          {optionLabels[idx]}
                        </span>
                        <div className="flex-1 min-w-0">
                          <MathText text={opt} />
                        </div>
                        {isRevealed && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        )}
                        {isRevealed && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Solution & Committee Logic */}
                {isRevealed && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-emerald-800">
                        {t('सही विकल्प:', 'Correct Option:')} ({optionLabels[q.correctIndex]})
                        {chosen !== undefined && (
                          <span className={chosen === q.correctIndex ? 'text-emerald-700 ml-2' : 'text-rose-700 ml-2'}>
                            {chosen === q.correctIndex
                              ? t('• आपका उत्तर सही (+3 अंक)', '• Your answer is correct (+3 marks)')
                              : t('• आपका उत्तर गलत (−1 अंक)', '• Your answer is wrong (−1 mark)')}
                          </span>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 text-indigo-800 font-semibold">
                        <HelpCircle className="w-3.5 h-3.5" />
                        {t('समिति लॉजिक:', 'Committee Logic:')} {q.committeeLogic}
                      </span>
                    </div>

                    <MathText text={q.solution} className="text-xs sm:text-sm text-slate-800" />

                    <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-950 flex gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{q.hinglishTrick}</span>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-3.5">
          <button
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            {t('← पिछला पृष्ठ', '← Previous')}
          </button>
          <span className="text-xs font-bold text-slate-700">
            {t(`पृष्ठ ${safePage} / ${totalPages}`, `Page ${safePage} / ${totalPages}`)}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            {t('अगला पृष्ठ →', 'Next →')}
          </button>
        </div>
      )}
    </div>
  );
};
