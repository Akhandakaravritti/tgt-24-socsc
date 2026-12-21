import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  Play,
  RotateCcw,
  ShieldAlert,
  XCircle
} from 'lucide-react';
import { ALL_QUESTIONS, MASTER_PROBABLE_PAPER, PYQ_ARCHIVE } from '../data/questionBank';
import { QuestionItem } from '../data/types';
import { MathText } from './MathText';

type MockMode = 'full_120' | 'gs_30' | 'math_90' | 'pyq_60';

const MODES: Record<MockMode, { title: string; subtitle: string; minutes: number; maxMarks: number }> = {
  full_120: {
    title: 'पूर्ण 24 दिसंबर महा-मॉक (120 प्रश्न)',
    subtitle: '30 सामान्य ज्ञान + 90 सामाजिक विज्ञान • 120 मिनट • 360 अंक (+3 / −1)',
    minutes: 120,
    maxMarks: 360
  },
  gs_30: {
    title: 'केवल सामान्य ज्ञान सेक्शनल टेस्ट (30 प्रश्न)',
    subtitle: 'GS1 + GS2 + GS3 • 25 मिनट • 90 अंक (+3 / −1)',
    minutes: 25,
    maxMarks: 90
  },
  math_90: {
    title: 'केवल सामाजिक विज्ञान मुख्य पेपर टेस्ट (90 प्रश्न)',
    subtitle: 'M1 से M12 सभी इकाइयाँ • 95 मिनट • 270 अंक (+3 / −1)',
    minutes: 95,
    maxMarks: 270
  },
  pyq_60: {
    title: 'विगत वर्ष PYQ मैराथन सेट (60 प्रश्न)',
    subtitle: '15 UPESSC GS + 45 TGT/LT सामाजिक विज्ञान • 60 मिनट • 180 अंक',
    minutes: 60,
    maxMarks: 180
  }
};

export const MockTestView: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState<MockMode>('full_120');
  const [stage, setStage] = useState<'lobby' | 'running' | 'result'>('lobby');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [showPaletteMobile, setShowPaletteMobile] = useState(false);

  const questions: QuestionItem[] = useMemo(() => {
    if (selectedMode === 'full_120') return MASTER_PROBABLE_PAPER;
    if (selectedMode === 'gs_30') return MASTER_PROBABLE_PAPER.filter((q) => q.section === 'gs');
    if (selectedMode === 'math_90') return MASTER_PROBABLE_PAPER.filter((q) => q.section === 'math');
    return PYQ_ARCHIVE;
  }, [selectedMode]);

  useEffect(() => {
    if (stage !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setStage('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage]);

  const startTest = (mode: MockMode) => {
    setSelectedMode(mode);
    setAnswers({});
    setMarked({});
    setCurrentIdx(0);
    setSecondsLeft(MODES[mode].minutes * 60);
    setStage('running');
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const results = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    const unitStats: Record<string, { name: string; total: number; correct: number; wrong: number }> = {};

    questions.forEach((q) => {
      if (!unitStats[q.unitId]) {
        unitStats[q.unitId] = { name: q.unitName, total: 0, correct: 0, wrong: 0 };
      }
      unitStats[q.unitId].total += 1;
      const ans = answers[q.id];
      if (ans === undefined) {
        unattempted += 1;
      } else if (ans === q.correctIndex) {
        correct += 1;
        unitStats[q.unitId].correct += 1;
      } else {
        wrong += 1;
        unitStats[q.unitId].wrong += 1;
      }
    });

    const netScore = correct * 3 - wrong;
    const maxMarks = questions.length * 3;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    return { correct, wrong, unattempted, netScore, maxMarks, accuracy, unitStats };
  }, [questions, answers]);

  const optionLabels = ['A', 'B', 'C', 'D'];

  if (stage === 'lobby') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-950 to-slate-900 text-white p-5 sm:p-6 shadow-md">
          <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
            <Clock className="w-6 h-6 text-amber-300" />
            <span>OMR परीक्षा सिम्युलेटर (+3 / −1 वास्तविक टाइमर सहित)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-3xl leading-relaxed">
            24 दिसंबर 2026 के वास्तविक परीक्षा माहौल की तरह 2 घंटे के टाइमर, Mark-for-Review, Question Palette और नेगेटिव-मार्किंग ऑडिट के साथ अभ्यास करें।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(Object.keys(MODES) as MockMode[]).map((modeKey) => {
            const info = MODES[modeKey];
            return (
              <div
                key={modeKey}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-300 transition"
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-indigo-50 text-indigo-800 px-2.5 py-0.5 rounded-full">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>+3 सही / −1 गलत</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{info.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{info.subtitle}</p>
                </div>
                <button
                  onClick={() => startTest(modeKey)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 px-4 cursor-pointer transition"
                >
                  <Play className="w-4 h-4" />
                  <span>परीक्षा प्रारंभ करें</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>3-पास OMR रणनीति:</strong> पहले 25 मिनट में 30 GS व 1-लाइन वाले सामाजिक विज्ञान प्रश्न निपटाएं; अगले 70 मिनट में मध्यम गणना वाले प्रश्न हल करें; अंतिम 15 मिनट केवल 50–50 वाले प्रश्नों के लिए रखें। ({ALL_QUESTIONS.length} प्रश्नों का डेटाबेस सक्रिय)।
        </div>
      </div>
    );
  }

  if (stage === 'running') {
    const q = questions[currentIdx];
    const chosen = answers[q.id];
    const isMarked = Boolean(marked[q.id]);

    return (
      <div className="space-y-4">
        {/* Top Bar */}
        <div className="sticky top-14 z-20 rounded-2xl bg-slate-900 text-white p-3 sm:p-4 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-bold text-amber-300">
              प्रश्न {currentIdx + 1} / {questions.length}
            </span>
            <span className="hidden sm:inline text-xs text-slate-300">
              ({q.section === 'gs' ? 'सामान्य ज्ञान' : 'सामाजिक विज्ञान'} • {q.unitId})
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl font-mono text-sm font-bold ${
                secondsLeft < 600 ? 'bg-rose-600 text-white animate-pulse' : 'bg-white/10 text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTime(secondsLeft)}</span>
            </div>

            <button
              onClick={() => setShowPaletteMobile((s) => !s)}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 text-xs font-bold cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>पैलेट</span>
            </button>

            <button
              onClick={() => setStage('result')}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs cursor-pointer"
            >
              सबमिट करें
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Active Question Card */}
          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                {q.code} • {q.unitName}
              </span>
              <button
                onClick={() => setMarked((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition ${
                  isMarked
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{isMarked ? 'पुनर्विचार हेतु चिन्हित' : 'Mark for Review'}</span>
              </button>
            </div>

            <MathText text={q.question} className="text-base sm:text-lg font-semibold text-slate-950" />

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const active = chosen === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                    className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3 transition cursor-pointer ${
                      active
                        ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200'
                        : 'border-slate-200 bg-stone-50 hover:bg-indigo-50/40'
                    }`}
                  >
                    <span
                      className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                        active
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-800 border-slate-300'
                      }`}
                    >
                      {optionLabels[idx]}
                    </span>
                    <div className="flex-1 text-sm">
                      <MathText text={opt} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <div className="flex gap-2">
                <button
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  ← पिछला
                </button>
                <button
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })
                  }
                  className="px-3 py-2 rounded-xl border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-50 cursor-pointer"
                >
                  विकल्प हटाएं
                </button>
              </div>

              {currentIdx < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  अगला प्रश्न →
                </button>
              ) : (
                <button
                  onClick={() => setStage('result')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  टेस्ट समाप्त व स्कोर देखें ✓
                </button>
              )}
            </div>
          </div>

          {/* Question Palette */}
          <aside
            className={`lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm ${
              showPaletteMobile ? 'block' : 'hidden lg:block'
            }`}
          >
            <h3 className="text-sm font-bold text-slate-900 mb-3">प्रश्न पैलेट ({Object.keys(answers).length}/{questions.length} हल)</h3>
            <div className="flex flex-wrap gap-2 text-[11px] mb-3 text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> हल किया
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-amber-500 inline-block" /> पुनर्विचार
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-slate-200 inline-block" /> शेष
              </span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
              {questions.map((item, idx) => {
                const isAns = answers[item.id] !== undefined;
                const isRev = Boolean(marked[item.id]);
                const isCur = idx === currentIdx;
                let bg = 'bg-slate-100 text-slate-700 border-slate-200';
                if (isRev) bg = 'bg-amber-500 text-white border-amber-600';
                else if (isAns) bg = 'bg-emerald-500 text-white border-emerald-600';

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentIdx(idx);
                      setShowPaletteMobile(false);
                    }}
                    className={`h-8 rounded-lg text-xs font-bold border cursor-pointer ${bg} ${
                      isCur ? 'ring-2 ring-indigo-600 ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Result View
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-5 sm:p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>{MODES[selectedMode].title} — परिणाम विश्लेषण</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              कुल स्कोर: {results.netScore} / {results.maxMarks} अंक
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              सटीकता (Accuracy): <strong>{results.accuracy}%</strong> • नेगेटिव मार्किंग से कटे अंक:{' '}
              <strong className="text-rose-300">−{results.wrong}</strong>
            </p>
          </div>
          <button
            onClick={() => setStage('lobby')}
            className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-4 py-2.5 text-xs font-extrabold cursor-pointer self-start"
          >
            <RotateCcw className="w-4 h-4" />
            <span>नया टेस्ट चुनें</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5 text-center">
          <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/30 p-3">
            <div className="text-xs text-emerald-200">सही (+3)</div>
            <div className="text-xl font-extrabold text-white">{results.correct}</div>
          </div>
          <div className="rounded-xl bg-rose-500/20 border border-rose-400/30 p-3">
            <div className="text-xs text-rose-200">गलत (−1)</div>
            <div className="text-xl font-extrabold text-white">{results.wrong}</div>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-3">
            <div className="text-xs text-slate-200">अनुत्तरित (0)</div>
            <div className="text-xl font-extrabold text-white">{results.unattempted}</div>
          </div>
        </div>
      </div>

      {/* Unit-wise breakdown */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          <span>इकाई-वार प्रदर्शन रिपोर्ट</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {Object.entries(results.unitStats).map(([uid, st]) => (
            <div key={uid} className="rounded-xl border border-slate-200 p-3 bg-stone-50/70">
              <div className="text-xs font-bold text-slate-900">{uid}: {st.name}</div>
              <div className="text-xs text-slate-600 mt-1 flex gap-3">
                <span className="text-emerald-700 font-semibold">सही: {st.correct}/{st.total}</span>
                <span className="text-rose-700 font-semibold">गलत: {st.wrong}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Question Review */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-slate-900">प्रश्नों की संपूर्ण समीक्षा</h3>
        {questions.map((q, idx) => {
          const ans = answers[q.id];
          const isCorrect = ans === q.correctIndex;
          return (
            <div key={q.id} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-800">
                  Q{idx + 1} ({q.code}) • {q.unitId}
                </span>
                {ans === undefined ? (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold">
                    छोड़ा गया (0)
                  </span>
                ) : isCorrect ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> सही (+3)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold">
                    <XCircle className="w-3.5 h-3.5" /> गलत (−1) • आपका: {optionLabels[ans]} | सही: {optionLabels[q.correctIndex]}
                  </span>
                )}
              </div>
              <MathText text={q.question} className="text-sm font-semibold text-slate-900" />
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1.5">
                <div>
                  <strong>सही उत्तर ({optionLabels[q.correctIndex]}): </strong>
                  <MathText text={q.options[q.correctIndex]} className="inline" />
                </div>
                <MathText text={q.solution} className="text-slate-700" />
                <div className="text-amber-900 font-medium">{q.hinglishTrick}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
