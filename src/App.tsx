import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Brain,
  CalendarCheck2,
  Clock,
  FileText,
  GraduationCap,
  Headphones,
  Languages,
  Layers,
  Sparkles
} from 'lucide-react';
import { AudiobooksView } from './components/AudiobooksView';
import { FlashcardsView } from './components/FlashcardsView';
import { IntelligenceView } from './components/IntelligenceView';
import { MockTestView } from './components/MockTestView';
import { NotesView } from './components/NotesView';
import { PdfsView } from './components/PdfsView';
import { QuestionBankView } from './components/QuestionBankView';
import { TrackerView } from './components/TrackerView';
import { useLanguage } from './context/LanguageContext';
import { SST_AUDIOBOOKS } from './data/audiobooks';

type TabId = 'intel' | 'notes' | 'audio' | 'bank' | 'mock' | 'cards' | 'tracker' | 'pdfs';

function readLocalList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const { lang, toggleLang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>('intel');
  const [revisedUnits, setRevisedUnits] = useState<string[]>(() => readLocalList('tgt24_socsc_revised_units'));
  const [masteredIds, setMasteredIds] = useState<string[]>(() => readLocalList('tgt24_socsc_mastered_cards'));
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => readLocalList('tgt24_socsc_done_tasks'));

  useEffect(() => {
    window.localStorage.setItem('tgt24_socsc_revised_units', JSON.stringify(revisedUnits));
  }, [revisedUnits]);

  useEffect(() => {
    window.localStorage.setItem('tgt24_socsc_mastered_cards', JSON.stringify(masteredIds));
  }, [masteredIds]);

  useEffect(() => {
    window.localStorage.setItem('tgt24_socsc_done_tasks', JSON.stringify(completedTaskIds));
  }, [completedTaskIds]);

  const toggleItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabs: Array<{
    id: TabId;
    label: string;
    shortLabel: string;
    icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'intel', label: t('समिति विश्लेषण', 'Strategy'), shortLabel: t('रणनीति', 'Plan'), icon: Brain },
    { id: 'notes', label: t('अध्ययन नोट्स', 'Notes'), shortLabel: t('नोट्स', 'Notes'), icon: BookOpen },
    { id: 'audio', label: t('ऑडियोबुक्स', 'Audiobooks'), shortLabel: t('ऑडियो', 'Audio'), icon: Headphones },
    { id: 'bank', label: t('180 प्रश्न बैंक', '180 Qs Bank'), shortLabel: t('प्रश्न', 'Qs'), icon: Sparkles },
    { id: 'mock', label: t('OMR मॉक टेस्ट', 'OMR Mock'), shortLabel: t('मॉक', 'Mock'), icon: Clock },
    { id: 'cards', label: t('फ्लैशकार्ड्स', 'Flashcards'), shortLabel: t('कार्ड्स', 'Cards'), icon: Layers },
    { id: 'tracker', label: t('ट्रैकर', 'Tracker'), shortLabel: t('ट्रैकर', 'Track'), icon: CalendarCheck2 },
    { id: 'pdfs', label: t('PDF डाउनलोड', 'PDFs'), shortLabel: 'PDF', icon: FileText }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 pb-20 md:pb-8">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-700 to-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                {t('UP TGT सामाजिक विज्ञान 2026 (24 Dec)', 'UP TGT Social Science 2026 (24 Dec)')}
              </h1>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                {t(
                  'UPESSC Advt. 07/2026 • 30 GS + 90 SST (इतिहास/भूगोल/नागरिक/अर्थशास्त्र) • +3 / −1',
                  'UPESSC Advt. 07/2026 • 30 GS + 90 Social Science • +3 / −1 Negative Marking'
                )}
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
            {tabs.map((tb) => {
              const Icon = tb.icon;
              const active = activeTab === tb.id;
              return (
                <button
                  key={tb.id}
                  onClick={() => handleTabChange(tb.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tb.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={toggleLang}
            aria-label="Switch Language"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-extrabold cursor-pointer shrink-0 transition"
          >
            <Languages className="w-3.5 h-3.5 text-indigo-700" />
            <span>{lang === 'hi' ? 'EN' : 'हिन्दी'}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {activeTab === 'intel' && <IntelligenceView />}
        {activeTab === 'notes' && (
          <NotesView
            revisedUnits={revisedUnits}
            onToggleRevised={(id) => toggleItem(setRevisedUnits, id)}
          />
        )}
        {activeTab === 'audio' && (
          <AudiobooksView
            chapters={SST_AUDIOBOOKS}
            subjectLabelHi="सामाजिक विज्ञान (H/G/P/E)"
            subjectLabelEn="Social Science (H/G/P/E)"
          />
        )}
        {activeTab === 'bank' && <QuestionBankView />}
        {activeTab === 'mock' && <MockTestView />}
        {activeTab === 'cards' && (
          <FlashcardsView
            masteredIds={masteredIds}
            onToggleMastered={(id) => toggleItem(setMasteredIds, id)}
          />
        )}
        {activeTab === 'tracker' && (
          <TrackerView
            completedTaskIds={completedTaskIds}
            onToggleTask={(id) => toggleItem(setCompletedTaskIds, id)}
            revisedUnits={revisedUnits}
            onToggleRevised={(id) => toggleItem(setRevisedUnits, id)}
          />
        )}
        {activeTab === 'pdfs' && <PdfsView />}
      </main>

      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 border-t border-slate-200 text-center text-xs text-slate-500">
        {t(
          'UPESSC प्रयागराज विज्ञापन संख्या 07/2026 (24 दिसंबर 2026) — सामाजिक विज्ञान एवं अनिवार्य सामान्य ज्ञान परीक्षा तैयारी पोर्टल। आधिकारिक सूचना हेतु ',
          'UPESSC Prayagraj Advt. No. 07/2026 (24 Dec 2026) — TGT Social Science & General Studies Portal. Check official notices at '
        )}
        <a
          href="https://upessc.up.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-700 font-semibold underline"
        >
          upessc.up.gov.in
        </a>
      </footer>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-1.5 grid grid-cols-8 gap-0.5 shadow-lg">
        {tabs.map((tb) => {
          const Icon = tb.icon;
          const active = activeTab === tb.id;
          return (
            <button
              key={tb.id}
              onClick={() => handleTabChange(tb.id)}
              className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer transition ${
                active ? 'text-indigo-700 bg-indigo-50' : 'text-slate-600'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate max-w-full px-0.5">{tb.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
