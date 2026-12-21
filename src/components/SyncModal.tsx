import React, { useState } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  Download,
  KeyRound,
  Link2,
  RefreshCw,
  Upload,
  X
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';

interface SyncModalProps {
  open: boolean;
  onClose: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({ open, onClose }) => {
  const { t } = useLanguage();
  const {
    syncStatus,
    syncMessage,
    syncConfig,
    saveSyncConfig,
    disconnectSync,
    syncNow,
    createSyncLink,
    exportSyncCode,
    importSyncCode,
    exportJson,
    importJson
  } = useProgress();

  const [tokenInput, setTokenInput] = useState(syncConfig.token);
  const [gistInput, setGistInput] = useState(syncConfig.gistId);
  const [codeInput, setCodeInput] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  if (!open) return null;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setFeedback(t('क्लिपबोर्ड कॉपी असफल रहा।', 'Clipboard copy failed.'));
    }
  };

  const handleSaveCloud = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');
    const ok = await saveSyncConfig({
      token: tokenInput.trim(),
      gistId: gistInput.trim()
    });
    setFeedback(
      ok
        ? t('क्लाउड सिंक सफलतापूर्वक कनेक्ट व मर्ज हो गया!', 'Cloud Sync connected and merged successfully!')
        : t('सिंक असफल — कृपया टोकन (gist scope) जाँचें।', 'Sync failed — please check token (gist scope).')
    );
  };

  const handleImportCode = () => {
    if (!codeInput.trim()) return;
    const ok = importSyncCode(codeInput);
    setFeedback(
      ok
        ? t('सिंक कोड से प्रगति सफलतापूर्वक इम्पोर्ट हो गई!', 'Progress imported from Sync Code!')
        : t('अमान्य सिंक कोड या लिंक।', 'Invalid Sync Code or link.')
    );
    if (ok) setCodeInput('');
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `up-tgt-2026-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importJson(String(reader.result || ''));
      setFeedback(
        ok
          ? t('JSON बैकअप से प्रगति मर्ज हो गई!', 'Progress merged from JSON backup!')
          : t('अमान्य JSON फ़ाइल।', 'Invalid JSON file.')
      );
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-amber-300" />
            <h3 className="font-bold text-base">
              {t('क्रॉस-डिवाइस प्रगति सिंक (किसी भी डिवाइस पर सुरक्षित)', 'Device-Agnostic Progress Sync')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            aria-label={t('बंद करें', 'Close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto text-sm">
          {/* Status bar */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {syncStatus === 'synced' ? (
                <Cloud className="w-4 h-4 text-emerald-600" />
              ) : (
                <CloudOff className="w-4 h-4 text-slate-500" />
              )}
              <span className="font-semibold text-slate-800">
                {syncStatus === 'synced'
                  ? t('क्लाउड सिंक सक्रिय (Auto-Sync)', 'Cloud Sync Active (Auto-Sync)')
                  : syncStatus === 'syncing'
                  ? t('सिंक हो रहा है...', 'Syncing...')
                  : syncStatus === 'error'
                  ? t('सिंक त्रुटि', 'Sync Error')
                  : t('केवल लोकल ब्राउज़र स्टोरेज', 'Local Browser Storage Only')}
              </span>
              {syncMessage && <span className="text-xs text-slate-500">({syncMessage})</span>}
            </div>
            {syncConfig.token && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t('अभी सिंक करें', 'Sync Now')}</span>
                </button>
                <button
                  type="button"
                  onClick={disconnectSync}
                  className="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-50 cursor-pointer"
                >
                  {t('डिस्कनेक्ट', 'Disconnect')}
                </button>
              </div>
            )}
          </div>

          {feedback && (
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 px-3 py-2 text-xs font-semibold">
              {feedback}
            </div>
          )}

          {/* Option 1: Zero-login Instant Sync Link & Code */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <Link2 className="w-4 h-4 text-indigo-600" />
              <span>{t('1. बिना लॉगिन तुरंत सिंक लिंक / कोड (फोन ↔ लैपटॉप)', '1. Zero-Login Instant Sync Link / Code')}</span>
            </div>
            <p className="text-xs text-slate-600">
              {t(
                'नीचे दिया लिंक कॉपी करके किसी भी फोन या ब्राउज़र में खोलें — आपकी सभी इकाइयाँ, फ्लैशकार्ड्स, मॉक टेस्ट और ऑडियो प्रगति अपने-आप मर्ज हो जाएगी।',
                'Copy this link and open it on any phone or browser — your revised units, flashcards, mock history, and audio progress merge automatically.'
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void copyText('link', createSyncLink())}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 cursor-pointer"
              >
                {copiedKey === 'link' ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'link' ? t('लिंक कॉपी हुआ!', 'Link Copied!') : t('सिंक लिंक कॉपी करें', 'Copy Sync Link')}</span>
              </button>
              <button
                type="button"
                onClick={() => void copyText('code', exportSyncCode())}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-200 cursor-pointer"
              >
                {copiedKey === 'code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'code' ? t('कोड कॉपी हुआ!', 'Code Copied!') : t('सिंक कोड कॉपी करें', 'Copy Sync Code')}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-200 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('JSON बैकअप', 'JSON Backup')}</span>
              </button>
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-200 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{t('JSON इम्पोर्ट', 'Import JSON')}</span>
                <input type="file" accept="application/json" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder={t('दूसरे डिवाइस का सिंक कोड या लिंक यहाँ पेस्ट करें...', 'Paste Sync Code or Sync Link from another device...')}
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={handleImportCode}
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
              >
                {t('मर्ज करें', 'Merge')}
              </button>
            </div>
          </div>

          {/* Option 2: GitHub Private Gist Auto-Sync */}
          <form onSubmit={handleSaveCloud} className="rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-amber-600" />
              <span>{t('2. ऑटोमैटिक क्लाउड सिंक (Private GitHub Gist)', '2. Automatic Cloud Sync (Private GitHub Gist)')}</span>
            </div>
            <p className="text-xs text-slate-600">
              {t(
                'एक बार अपना GitHub Personal Access Token (केवल `gist` permission) डालें — हर बदलाव अपने-आप Private Gist में सेव होगा और किसी भी डिवाइस पर उसी टोकन से वापस आ जाएगा।',
                'Enter your GitHub Personal Access Token (`gist` scope only) once — every update auto-saves to a Private Gist and restores on any device.'
              )}
            </p>
            <div className="space-y-2">
              <input
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder={t('GitHub Token (ghp_... या github_pat_...)', 'GitHub Token (ghp_... or github_pat_...)')}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                value={gistInput}
                onChange={(e) => setGistInput(e.target.value)}
                placeholder={t('Gist ID (वैकल्पिक — खाली छोड़ने पर स्वतः बनेगा)', 'Gist ID (optional — auto-created/detected if blank)')}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
            >
              <Cloud className="w-3.5 h-3.5 text-amber-300" />
              <span>{t('क्लाउड सिंक सेव व कनेक्ट करें', 'Save & Connect Cloud Sync')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
