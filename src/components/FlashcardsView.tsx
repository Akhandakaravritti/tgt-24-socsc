import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Layers, RotateCw, Shuffle, Tag } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { MathText } from './MathText';

interface FlashcardsViewProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ masteredIds, onToggleMastered }) => {
  const [section, setSection] = useState<'all' | 'math' | 'gs'>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);

  const deck = useMemo(() => {
    let list = FLASHCARDS.filter((c) => {
      if (section !== 'all' && c.section !== section) return false;
      if (onlyUnmastered && masteredIds.includes(c.id)) return false;
      return true;
    });
    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
    }
    return list;
  }, [section, onlyUnmastered, masteredIds, shuffledOrder]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIndex];

  const handleShuffle = () => {
    const ids = FLASHCARDS.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" />
              <span>उच्च-भार सूत्र एवं 2026 GK फ्लैशकार्ड्स ({FLASHCARDS.length} मास्टर कार्ड्स)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              कार्ड पर क्लिक कर उत्तर व Hinglish Trap Note देखें — परीक्षा से पहले अंतिम 48 घंटे में सबसे तेज़ दोहराव।
            </p>
          </div>
          <div className="text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl shrink-0">
            याद हो गए: {masteredIds.length} / {FLASHCARDS.length}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `सभी (${FLASHCARDS.length})` },
              { id: 'math', label: 'सामाजिक विज्ञान सूत्र (40)' },
              { id: 'gs', label: 'सामान्य ज्ञान 2026 (16)' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setSection(t.id as 'all' | 'math' | 'gs');
                  setIndex(0);
                  setFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  section === t.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setOnlyUnmastered((v) => !v);
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                onlyUnmastered
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-white border-slate-300 text-slate-700'
              }`}
            >
              {onlyUnmastered ? 'केवल शेष कार्ड्स ✓' : 'केवल याद करने शेष दिखाएं'}
            </button>
            <button
              onClick={handleShuffle}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>शफ़ल</span>
            </button>
          </div>
        </div>
      </div>

      {!current ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <div className="text-base font-bold text-emerald-950">बधाई! इस श्रेणी के सभी फ्लैशकार्ड्स तैयार हो चुके हैं।</div>
          <button
            onClick={() => setOnlyUnmastered(false)}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            सभी कार्ड्स फिर से देखें
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Interactive Flip Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className={`min-h-[290px] sm:min-h-[320px] rounded-3xl border-2 p-6 sm:p-8 shadow-md cursor-pointer transition flex flex-col justify-between ${
              flipped
                ? 'bg-gradient-to-br from-indigo-950 to-slate-900 text-white border-indigo-700'
                : 'bg-white text-slate-900 border-indigo-200 hover:border-indigo-400'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                  flipped ? 'bg-white/15 text-amber-300' : 'bg-indigo-50 text-indigo-800'
                }`}
              >
                <Tag className="w-3 h-3" />
                {current.unitId} • {current.category}
              </span>
              <span className={`text-xs font-bold ${flipped ? 'text-slate-300' : 'text-slate-500'}`}>
                कार्ड {safeIndex + 1} / {deck.length} • {flipped ? 'उत्तर (Back)' : 'प्रश्न (Front)'}
              </span>
            </div>

            <div className="my-5">
              {!flipped ? (
                <div className="text-center space-y-3">
                  <MathText text={current.front} className="text-base sm:text-xl font-bold text-slate-950" />
                  <p className="text-xs text-indigo-600 font-semibold">(उत्तर और Hinglish Trap देखने के लिए टैप करें)</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <MathText text={current.back} className="text-sm sm:text-base text-white [&_.katex]:text-white [&_strong]:text-amber-300" />
                  <div className="rounded-xl bg-amber-400/15 border border-amber-400/30 p-3 text-xs text-amber-200">
                    <strong>Trap Alert: </strong>
                    {current.trapNote}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs opacity-75">
              <RotateCw className="w-3.5 h-3.5" />
              <span>पलटने के लिए कार्ड पर क्लिक करें</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setIndex((i) => (i - 1 + deck.length) % deck.length);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold cursor-pointer hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>पिछला</span>
            </button>

            <button
              onClick={() => onToggleMastered(current.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                masteredIds.includes(current.id)
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {masteredIds.includes(current.id) ? 'याद हो गया ✓ (हटाएं)' : 'याद हो गया चिन्हित करें'}
              </span>
            </button>

            <button
              onClick={() => {
                setIndex((i) => (i + 1) % deck.length);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              <span>अगला</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
