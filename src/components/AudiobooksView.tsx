import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import { buildUrl } from '../utils/router';

export interface AudiobookChapter {
  id: string;
  unitId: string;
  section: 'subject' | 'gs';
  titleHi: string;
  titleEn: string;
  durationLabel: string;
  scriptHi: string[];
  scriptEn: string[];
}

interface AudiobooksViewProps {
  chapters: AudiobookChapter[];
  subjectLabelHi: string;
  subjectLabelEn: string;
  initialChapterId?: string;
  onChapterRoute?: (id?: string) => void;
}

export const AudiobooksView: React.FC<AudiobooksViewProps> = ({
  chapters,
  subjectLabelHi,
  subjectLabelEn,
  initialChapterId,
  onChapterRoute
}) => {
  const { lang, t } = useLanguage();
  const { completedAudioIds, markAudioCompleted } = useProgress();
  const [audioLang, setAudioLang] = useState<'hi' | 'en'>(lang);
  const [sectionFilter, setSectionFilter] = useState<'all' | 'subject' | 'gs'>('all');
  const [activeId, setActiveId] = useState<string>(initialChapterId || chapters[0]?.id || '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [chunkIdx, setChunkIdx] = useState(0);
  const [rate, setRate] = useState(1.0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [autoAdvance, setAutoAdvance] = useState(true);

  const playingRef = useRef(false);
  const chunkRef = useRef(0);

  useEffect(() => {
    playingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    setChunkIdx(0);
    chunkRef.current = 0;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAudioLang(lang);
  }, [lang]);

  useEffect(() => {
    if (initialChapterId && chapters.some((c) => c.id === initialChapterId)) {
      setActiveId(initialChapterId);
    }
  }, [initialChapterId, chapters]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const filteredChapters = useMemo(() => {
    return chapters.filter((c) => sectionFilter === 'all' || c.section === sectionFilter);
  }, [chapters, sectionFilter]);

  const activeChapter = useMemo(() => {
    return chapters.find((c) => c.id === activeId) ?? filteredChapters[0] ?? chapters[0];
  }, [chapters, filteredChapters, activeId]);

  const scriptLines = useMemo(() => {
    if (!activeChapter) return [];
    return audioLang === 'hi' ? activeChapter.scriptHi : activeChapter.scriptEn;
  }, [activeChapter, audioLang]);

  const matchingVoices = useMemo(() => {
    const prefix = audioLang === 'hi' ? 'hi' : 'en';
    const filtered = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
    return filtered.length > 0 ? filtered : voices;
  }, [voices, audioLang]);

  const stopSpeech = () => {
    playingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    setChunkIdx(0);
    chunkRef.current = 0;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakChunk = (lines: string[], idx: number, chapterId: string) => {
    if (!('speechSynthesis' in window)) return;
    if (idx >= lines.length) {
      markAudioCompleted(chapterId);
      playingRef.current = false;
      setIsPlaying(false);
      setIsPaused(false);
      setChunkIdx(0);
      chunkRef.current = 0;
      if (autoAdvance) {
        const curPos = filteredChapters.findIndex((c) => c.id === chapterId);
        if (curPos !== -1 && curPos + 1 < filteredChapters.length) {
          const nextChap = filteredChapters[curPos + 1];
          setActiveId(nextChap.id);
          const nextLines = audioLang === 'hi' ? nextChap.scriptHi : nextChap.scriptEn;
          window.setTimeout(() => {
            playingRef.current = true;
            setIsPlaying(true);
            setIsPaused(false);
            speakChunk(nextLines, 0, nextChap.id);
          }, 250);
        }
      }
      return;
    }

    const utter = new SpeechSynthesisUtterance(lines[idx]);
    utter.lang = audioLang === 'hi' ? 'hi-IN' : 'en-IN';
    utter.rate = rate;

    const chosenVoice =
      voices.find((v) => v.voiceURI === selectedVoiceURI) ||
      matchingVoices[0];
    if (chosenVoice) {
      utter.voice = chosenVoice;
    }

    utter.onstart = () => {
      setChunkIdx(idx);
      chunkRef.current = idx;
    };

    utter.onend = () => {
      if (playingRef.current) {
        speakChunk(lines, idx + 1, chapterId);
      }
    };

    utter.onerror = () => {
      playingRef.current = false;
      setIsPlaying(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utter);
  };

  const handlePlay = (startIdx = chunkIdx) => {
    if (!('speechSynthesis' in window)) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      playingRef.current = true;
      return;
    }
    window.speechSynthesis.cancel();
    playingRef.current = true;
    setIsPlaying(true);
    setIsPaused(false);
    speakChunk(scriptLines, startIdx, activeChapter.id);
  };

  const handlePause = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleSelectChapter = (id: string) => {
    stopSpeech();
    setActiveId(id);
    onChapterRoute?.(id);
  };

  const handlePrevNext = (dir: -1 | 1) => {
    const idx = filteredChapters.findIndex((c) => c.id === activeChapter.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredChapters.length) % filteredChapters.length;
    handleSelectChapter(filteredChapters[nextIdx].id);
  };

  const handleDownloadTranscript = () => {
    if (!activeChapter) return;
    const title = audioLang === 'hi' ? activeChapter.titleHi : activeChapter.titleEn;
    const text = `${title}\n${'='.repeat(50)}\n\n${scriptLines.join('\n\n')}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeChapter.unitId}-audiobook-${audioLang}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const progressPct = scriptLines.length > 0 ? Math.round(((chunkIdx + 1) / scriptLines.length) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 px-3 py-1 text-xs font-bold text-amber-300 mb-2">
              <Headphones className="w-3.5 h-3.5" />
              <span>{t('द्विभाषी ऑडियोबुक मोड • चलते-फिरते रिवीजन', 'Bilingual Audiobook Mode • Hands-Free Revision')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {t('संपूर्ण पाठ्यक्रम ऑडियोबुक्स (हिन्दी + English)', 'Complete Syllabus Audiobooks (Hindi + English)')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              {t(
                'सभी मुख्य विषयों के महत्वपूर्ण सूत्र, प्रमेय, परीक्षा जाल (Traps) और 2026 समसामयिकी अब सुनकर दोहराएं।',
                'Listen and revise every high-yield concept, formula, exam trap, and 2026 current affairs chapter hands-free.'
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-xl border border-white/15 self-start">
            <button
              onClick={() => {
                stopSpeech();
                setAudioLang('hi');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                audioLang === 'hi' ? 'bg-amber-400 text-slate-950' : 'text-white hover:bg-white/10'
              }`}
            >
              हिन्दी Audio
            </button>
            <button
              onClick={() => {
                stopSpeech();
                setAudioLang('en');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                audioLang === 'en' ? 'bg-amber-400 text-slate-950' : 'text-white hover:bg-white/10'
              }`}
            >
              English Audio
            </button>
          </div>
        </div>
      </div>

      {!speechSupported && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-xs sm:text-sm text-rose-900">
          {t(
            'आपके ब्राउज़र में Web Speech API उपलब्ध नहीं है। आप नीचे पूरा ऑडियो स्क्रिप्ट पढ़ सकते हैं या डाउनलोड कर सकते हैं।',
            'Web Speech API is not supported in this browser. You can still read or download the full audiobook transcript below.'
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Chapter Playlist */}
        <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: t(`सभी (${chapters.length})`, `All (${chapters.length})`) },
              { id: 'subject', label: t(subjectLabelHi, subjectLabelEn) },
              { id: 'gs', label: t('सामान्य ज्ञान (GS)', 'General Studies') }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSectionFilter(tab.id as 'all' | 'subject' | 'gs')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  sectionFilter === tab.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
            {filteredChapters.map((chap, idx) => {
              const active = chap.id === activeChapter?.id;
              const isDone = completedAudioIds.includes(chap.id);
              return (
                <div
                  key={chap.id}
                  className={`rounded-xl border p-3 transition flex items-start gap-2 ${
                    active
                      ? 'bg-indigo-50 border-indigo-400 ring-1 ring-indigo-200'
                      : 'bg-stone-50/70 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <button
                    onClick={() => handleSelectChapter(chap.id)}
                    className="flex-1 text-left cursor-pointer min-w-0"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-indigo-700 gap-2">
                      <span className="inline-flex items-center gap-1">
                        Track {idx + 1} • {chap.unitId}
                        {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                      </span>
                      <span className="text-slate-500">{chap.durationLabel}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 line-clamp-2">
                      {audioLang === 'hi' ? chap.titleHi : chap.titleEn}
                    </div>
                  </button>
                  <a
                    href={buildUrl('audio', chap.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t('नए टैब में खोलें', 'Open in new tab')}
                    className="p-1 text-slate-400 hover:text-indigo-600 shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Active Player & Live Teleprompter */}
        <section className="lg:col-span-8 space-y-4">
          {activeChapter && (
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-bold">
                    {activeChapter.unitId} • {audioLang === 'hi' ? 'हिन्दी ऑडियो' : 'English Audio'}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
                    {audioLang === 'hi' ? activeChapter.titleHi : activeChapter.titleEn}
                  </h3>
                </div>

                <button
                  onClick={handleDownloadTranscript}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t('स्क्रिप्ट डाउनलोड', 'Download Script')}</span>
                </button>
              </div>

              {/* Player Controls */}
              <div className="rounded-2xl bg-slate-900 text-white p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePrevNext(-1)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
                      title={t('पिछला अध्याय', 'Previous Chapter')}
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>

                    {!isPlaying ? (
                      <button
                        onClick={() => handlePlay(chunkIdx)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>{isPaused ? t('जारी रखें', 'Resume') : t('सुनें (Play)', 'Play Audio')}</span>
                      </button>
                    ) : (
                      <button
                        onClick={handlePause}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm cursor-pointer"
                      >
                        <Pause className="w-4 h-4 fill-current" />
                        <span>{t('रोकें (Pause)', 'Pause')}</span>
                      </button>
                    )}

                    <button
                      onClick={stopSpeech}
                      className="p-2 rounded-xl bg-white/10 hover:bg-rose-600/80 cursor-pointer"
                      title={t('बंद करें', 'Stop')}
                    >
                      <Square className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handlePrevNext(1)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
                      title={t('अगला अध्याय', 'Next Chapter')}
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Speed & Autoplay */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-slate-300">{t('गति:', 'Speed:')}</span>
                    {[0.85, 1.0, 1.15, 1.35].map((r) => (
                      <button
                        key={r}
                        onClick={() => setRate(r)}
                        className={`px-2 py-1 rounded-lg font-bold cursor-pointer ${
                          rate === r ? 'bg-indigo-500 text-white' : 'bg-white/10 text-slate-200'
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
                    <span>
                      {t('अनुच्छेद', 'Segment')} {chunkIdx + 1} / {scriptLines.length} ({progressPct}%)
                    </span>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoAdvance}
                        onChange={(e) => setAutoAdvance(e.target.checked)}
                        className="accent-amber-400"
                      />
                      <span>{t('स्वतः अगला अध्याय चलाएं', 'Auto-play next chapter')}</span>
                    </label>
                  </div>
                </div>

                {/* Voice Picker */}
                {matchingVoices.length > 0 && (
                  <div className="flex items-center gap-2 text-xs pt-1 border-t border-white/10">
                    <Volume2 className="w-4 h-4 text-amber-300 shrink-0" />
                    <select
                      value={selectedVoiceURI}
                      onChange={(e) => setSelectedVoiceURI(e.target.value)}
                      className="bg-slate-800 text-white rounded-lg px-2.5 py-1 text-xs border border-white/15 flex-1 max-w-sm"
                    >
                      <option value="">
                        {t('डिफ़ॉल्ट सिस्टम आवाज़ (Auto)', 'Default System Voice (Auto)')}
                      </option>
                      {matchingVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Interactive Transcript (Click any paragraph to start from there!) */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-500">
                  {t(
                    'लाइव ऑडियो ट्रांसक्रिप्ट (किसी भी बिंदु से सुनने के लिए पैराग्राफ पर क्लिक करें):',
                    'Live Audio Transcript (click any paragraph to play from there):'
                  )}
                </div>
                <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                  {scriptLines.map((line, i) => {
                    const activeLine = i === chunkIdx && (isPlaying || isPaused);
                    return (
                      <button
                        key={i}
                        onClick={() => handlePlay(i)}
                        className={`w-full text-left rounded-xl border p-3 text-xs sm:text-sm leading-relaxed transition cursor-pointer ${
                          activeLine
                            ? 'bg-amber-50 border-amber-400 text-slate-950 font-semibold ring-1 ring-amber-300'
                            : 'bg-stone-50 border-slate-200 text-slate-700 hover:bg-indigo-50/40'
                        }`}
                      >
                        <span className="text-[11px] font-bold text-indigo-700 mr-2">[{i + 1}]</span>
                        {line}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
