import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Brain,
  CalendarCheck2,
  Clock,
  Cloud,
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
import { SyncModal } from './components/SyncModal';
import { TrackerView } from './components/TrackerView';
import { useLanguage } from './context/LanguageContext';
import { useProgress } from './context/ProgressContext';
import { SST_AUDIOBOOKS } from './data/audiobooks';
import { useLocalizedNotes } from './data/localized';
import { applyDocumentMeta, buildUrl, getRouteMeta, parseRoute, RouteState, TabId } from './utils/router';

export function App() {
  const { lang, toggleLang, t } = useLanguage();
  const {
    revisedUnits,
    masteredIds,
    completedTaskIds,
    toggleRevisedUnit,
    toggleMasteredCard,
    toggleCompletedTask,
    syncStatus
  } = useProgress();
  const allNotes = useLocalizedNotes();

  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { tab: 'intel' }
  );
  const [syncOpen, setSyncOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((tab: TabId, param?: string, scrollTop = false) => {
    const url = buildUrl(tab, param);
    if (window.location.pathname !== url) {
      window.history.pushState({}, '', url);
    }
    setRoute({ tab, param });
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    let extraTitle: string | undefined;
    if (route.tab === 'notes' && route.param) {
      const mod = allNotes.find((m) => m.id === route.param);
      extraTitle = mod ? mod.titleHi : route.param;
    } else if (route.tab === 'audio' && route.param) {
      const chap = SST_AUDIOBOOKS.find((c) => c.id === route.param);
      extraTitle = chap ? (lang === 'hi' ? chap.titleHi : chap.titleEn) : route.param;
    } else if (route.tab === 'mock' && route.param) {
      extraTitle = route.param;
    }
    const meta = getRouteMeta(route, lang, 'socsc', extraTitle);
    applyDocumentMeta(meta);
  }, [route, lang, allNotes]);

  const activeTab = route.tab;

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
          <a
            href={buildUrl('intel')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
              e.preventDefault();
              navigate('intel', undefined, true);
            }}
            className="flex items-center gap-2 min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-700 to-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                {t('UP TGT सामाजिक विज्ञान 2026 (24 Dec)', 'UP TGT Social Science 2026 (24 Dec)')}
              </h1>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                {t(
                  'UPESSC Advt. 07/2026 • 30 GS + 90 सामाजिक विज्ञान • +3 / −1 नेगेटिव मार्किंग',
                  'UPESSC Advt. 07/2026 • 30 GS + 90 Social Science • +3 / −1 Negative Marking'
                )}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
            {tabs.map((tb) => {
              const Icon = tb.icon;
              const active = activeTab === tb.id;
              return (
                <a
                  key={tb.id}
                  href={buildUrl(tb.id)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                    e.preventDefault();
                    navigate(tb.id, undefined, true);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tb.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Sync + Language Switcher */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setSyncOpen(true)}
              aria-label={t('क्लाउड प्रगति सिंक', 'Cloud Progress Sync')}
              title={t('किसी भी डिवाइस पर प्रगति सिंक करें', 'Sync progress across devices')}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition ${
                syncStatus === 'synced'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {syncStatus === 'synced' ? t('सिंक्ड', 'Synced') : t('सिंक', 'Sync')}
              </span>
            </button>

            <button
              onClick={toggleLang}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-extrabold cursor-pointer transition"
            >
              <Languages className="w-3.5 h-3.5 text-indigo-700" />
              <span>{lang === 'hi' ? 'EN' : 'हिन्दी'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {activeTab === 'intel' && (
          <IntelligenceView
            subjectShortHi="सामाजिक विज्ञान"
            subjectShortEn="Social Science"
            vacancySummaryHi="17,735 (सामाजिक विज्ञान: 2,800+)"
            vacancySummaryEn="17,735 (Social Science: 2,800+)"
          />
        )}
        {activeTab === 'notes' && (
          <NotesView
            revisedUnits={revisedUnits}
            onToggleRevised={toggleRevisedUnit}
            initialModuleId={route.param}
            onModuleRoute={(id) => navigate('notes', id)}
          />
        )}
        {activeTab === 'audio' && (
          <AudiobooksView
            chapters={SST_AUDIOBOOKS}
            subjectLabelHi="सामाजिक विज्ञान (H, G, P, E)"
            subjectLabelEn="Social Science (H, G, P, E)"
            initialChapterId={route.param}
            onChapterRoute={(id) => navigate('audio', id)}
          />
        )}
        {activeTab === 'bank' && (
          <QuestionBankView
            initialFilter={route.param}
            onFilterRoute={(f) => navigate('bank', f)}
          />
        )}
        {activeTab === 'mock' && (
          <MockTestView
            subjectLabelHi="सामाजिक विज्ञान"
            subjectLabelEn="Social Science"
            unitRangeLabelHi="H1–H3, G1–G3, P1–P3, E1–E3 सभी इकाइयाँ"
            unitRangeLabelEn="All H1–E3 Units"
            initialMode={route.param}
            onModeRoute={(m) => navigate('mock', m)}
          />
        )}
        {activeTab === 'cards' && (
          <FlashcardsView
            masteredIds={masteredIds}
            onToggleMastered={toggleMasteredCard}
            initialSection={route.param}
            onSectionRoute={(s) => navigate('cards', s)}
          />
        )}
        {activeTab === 'tracker' && (
          <TrackerView
            completedTaskIds={completedTaskIds}
            onToggleTask={toggleCompletedTask}
            revisedUnits={revisedUnits}
            onToggleRevised={toggleRevisedUnit}
            onOpenSync={() => setSyncOpen(true)}
          />
        )}
        {activeTab === 'pdfs' && <PdfsView />}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 border-t border-slate-200 text-center text-xs text-slate-500">
        {t(
          'UPESSC प्रयागराज विज्ञापन संख्या 07/2026 (24 दिसंबर 2026) — सामाजिक विज्ञान (इतिहास, भूगोल, नागरिकशास्त्र, अर्थशास्त्र) व सामान्य ज्ञान तैयारी पोर्टल। आधिकारिक सूचना हेतु ',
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

      {/* Mobile / Tablet Bottom Sticky Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-1.5 grid grid-cols-8 gap-0.5 shadow-lg">
        {tabs.map((tb) => {
          const Icon = tb.icon;
          const active = activeTab === tb.id;
          return (
            <a
              key={tb.id}
              href={buildUrl(tb.id)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
                e.preventDefault();
                navigate(tb.id, undefined, true);
              }}
              className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer transition ${
                active ? 'text-indigo-700 bg-indigo-50' : 'text-slate-600'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate max-w-full px-0.5">{tb.shortLabel}</span>
            </a>
          );
        })}
      </nav>

      <SyncModal open={syncOpen} onClose={() => setSyncOpen(false)} />
    </div>
  );
}

export default App;
