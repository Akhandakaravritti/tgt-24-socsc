import React, { useMemo, useState } from 'react';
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
import { ALL_QUESTIONS } from '../data/questionBank';
import { WEIGHTAGE_MATRIX } from '../data/examIntelligence';
import { MathText } from './MathText';

export const QuestionBankView: React.FC = () => {
  const [setType, setSetType] = useState<'all' | 'probable_master' | 'pyq_archive'>('probable_master');
  const [section, setSection] = useState<'all' | 'math' | 'gs'>('all');
  const [unitFilter, setUnitFilter] = useState<string>('ALL');
  const [diffFilter, setDiffFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [page, setPage] = useState(1);
  const perPage = 15;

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
  }, [setType, section, unitFilter, diffFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const handleSelectOption = (qid: number, idx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qid]: idx }));
    setRevealedSolutions((prev) => ({ ...prev, [qid]: true }));
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="space-y-5">
      {/* Filter Header */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span>180 संभावित व PYQ प्रश्न बैंक (पूर्ण हल व Hinglish ट्रिक्स सहित)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              120 मास्टर संभावित प्रश्न (24 Dec मॉडल पेपर) + 60 विगत वर्षों (UP TGT 2011–2021 व UPESSC GS) प्रश्न।
            </p>
          </div>
          <div className="text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 px-3 py-1.5 rounded-xl shrink-0">
            प्रदर्शित: {filtered.length} प्रश्न
          </div>
        </div>

        {/* Set Type Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'probable_master', label: '24 Dec संभावित मास्टर सेट (120 Qs)' },
            { id: 'pyq_archive', label: 'विगत वर्ष PYQ आर्काइव (60 Qs)' },
            { id: 'all', label: 'संपूर्ण बैंक (180 Qs)' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setSetType(t.id as 'all' | 'probable_master' | 'pyq_archive');
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                setType === t.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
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
              placeholder="खोजें (कैटेनरी, शंकु, ऑयलर, बजट)..."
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
            <option value="all">सभी खंड (सामाजिक विज्ञान + सामान्य ज्ञान)</option>
            <option value="math">केवल सामाजिक विज्ञान (135 प्रश्न)</option>
            <option value="gs">केवल सामान्य ज्ञान (45 प्रश्न)</option>
          </select>

          <select
            value={unitFilter}
            onChange={(e) => {
              setUnitFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white"
          >
            <option value="ALL">सभी इकाइयाँ (15 Units)</option>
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
            <option value="ALL">सभी कठिनाई स्तर</option>
            <option value="आसान (Easy)">आसान (Easy)</option>
            <option value="मध्यम (Moderate)">मध्यम (Moderate)</option>
            <option value="कठिन / ट्रिकी (Tricky)">कठिन / ट्रिकी (Tricky)</option>
          </select>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {visible.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
            <Filter className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            चुने गए फ़िल्टर के अनुसार कोई प्रश्न नहीं मिला। कृपया फ़िल्टर बदलें।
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
                      {q.difficulty}
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      setRevealedSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                  >
                    {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>{isRevealed ? 'हल छिपाएं' : 'उत्तर व हल देखें'}</span>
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
                        सही विकल्प: ({optionLabels[q.correctIndex]})
                        {chosen !== undefined && (
                          <span className={chosen === q.correctIndex ? 'text-emerald-700 ml-2' : 'text-rose-700 ml-2'}>
                            {chosen === q.correctIndex ? '• आपका उत्तर सही (+3 अंक)' : '• आपका उत्तर गलत (−1 अंक)'}
                          </span>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 text-indigo-800 font-semibold">
                        <HelpCircle className="w-3.5 h-3.5" />
                        समिति लॉजिक: {q.committeeLogic}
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
            ← पिछला पृष्ठ
          </button>
          <span className="text-xs font-bold text-slate-700">
            पृष्ठ {safePage} / {totalPages}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            अगला पृष्ठ →
          </button>
        </div>
      )}
    </div>
  );
};
