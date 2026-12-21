import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppLang, useLanguage } from './LanguageContext';

export interface MockHistoryEntry {
  id: string;
  mode: string;
  score: number;
  maxMarks: number;
  correct: number;
  wrong: number;
  date: string;
}

export interface ProgressState {
  revisedUnits: string[];
  masteredIds: string[];
  completedTaskIds: string[];
  completedAudioIds: string[];
  mockHistory: MockHistoryEntry[];
  lang: AppLang;
  updatedAt: number;
}

export interface SyncConfig {
  token: string;
  gistId: string;
  lastSyncedAt?: number;
}

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error';

interface ProgressContextValue {
  revisedUnits: string[];
  masteredIds: string[];
  completedTaskIds: string[];
  completedAudioIds: string[];
  mockHistory: MockHistoryEntry[];
  toggleRevisedUnit: (id: string) => void;
  toggleMasteredCard: (id: string) => void;
  toggleCompletedTask: (id: string) => void;
  markAudioCompleted: (id: string) => void;
  addMockHistory: (entry: MockHistoryEntry) => void;
  syncStatus: SyncStatus;
  syncMessage: string;
  syncConfig: SyncConfig;
  saveSyncConfig: (cfg: SyncConfig) => Promise<boolean>;
  disconnectSync: () => void;
  syncNow: () => Promise<boolean>;
  createSyncLink: () => string;
  exportSyncCode: () => string;
  importSyncCode: (code: string) => boolean;
  exportJson: () => string;
  importJson: (raw: string) => boolean;
}

const STORAGE_KEYS = {
  revised: 'tgt24_revised_units',
  mastered: 'tgt24_mastered_cards',
  tasks: 'tgt24_done_tasks',
  audio: 'tgt24_done_audio',
  mock: 'tgt24_mock_history',
  updated: 'tgt24_updated_at',
  syncCfg: 'tgt24_cloud_sync_cfg'
};

function readList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readMockHistory(): MockHistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.mock);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSyncConfig(): SyncConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.syncCfg);
    if (!raw) return { token: '', gistId: '' };
    const parsed = JSON.parse(raw);
    return {
      token: typeof parsed.token === 'string' ? parsed.token : '',
      gistId: typeof parsed.gistId === 'string' ? parsed.gistId : '',
      lastSyncedAt: typeof parsed.lastSyncedAt === 'number' ? parsed.lastSyncedAt : undefined
    };
  } catch {
    return { token: '', gistId: '' };
  }
}

function mergeUnique(a: string[], b: string[]): string[] {
  return Array.from(new Set([...a, ...b]));
}

function mergeMockHistory(a: MockHistoryEntry[], b: MockHistoryEntry[]): MockHistoryEntry[] {
  const byId = new Map<string, MockHistoryEntry>();
  for (const item of [...a, ...b]) {
    if (item && item.id) byId.set(item.id, item);
  }
  return Array.from(byId.values()).slice(-30);
}

function encodeBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(b64: string): string {
  const norm = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const bin = atob(norm);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{
  children: React.ReactNode;
  gistFilename?: string;
}> = ({ children, gistFilename = 'tgt24-progress-sync.json' }) => {
  const { lang, setLang } = useLanguage();
  const [revisedUnits, setRevisedUnits] = useState<string[]>(() => readList(STORAGE_KEYS.revised));
  const [masteredIds, setMasteredIds] = useState<string[]>(() => readList(STORAGE_KEYS.mastered));
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => readList(STORAGE_KEYS.tasks));
  const [completedAudioIds, setCompletedAudioIds] = useState<string[]>(() => readList(STORAGE_KEYS.audio));
  const [mockHistory, setMockHistory] = useState<MockHistoryEntry[]>(() => readMockHistory());
  const [updatedAt, setUpdatedAt] = useState<number>(() => {
    const raw = window.localStorage.getItem(STORAGE_KEYS.updated);
    return raw ? Number(raw) || Date.now() : Date.now();
  });

  const [syncConfig, setSyncConfig] = useState<SyncConfig>(() => readSyncConfig());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    readSyncConfig().token ? 'synced' : 'local'
  );
  const [syncMessage, setSyncMessage] = useState<string>('');
  const debounceRef = useRef<number | null>(null);
  const isPullingRef = useRef(false);

  const buildSnapshot = useCallback((): ProgressState => {
    return {
      revisedUnits,
      masteredIds,
      completedTaskIds,
      completedAudioIds,
      mockHistory,
      lang,
      updatedAt
    };
  }, [revisedUnits, masteredIds, completedTaskIds, completedAudioIds, mockHistory, lang, updatedAt]);

  const applyMergedSnapshot = useCallback(
    (incoming: Partial<ProgressState>) => {
      if (Array.isArray(incoming.revisedUnits)) {
        setRevisedUnits((prev) => mergeUnique(prev, incoming.revisedUnits!));
      }
      if (Array.isArray(incoming.masteredIds)) {
        setMasteredIds((prev) => mergeUnique(prev, incoming.masteredIds!));
      }
      if (Array.isArray(incoming.completedTaskIds)) {
        setCompletedTaskIds((prev) => mergeUnique(prev, incoming.completedTaskIds!));
      }
      if (Array.isArray(incoming.completedAudioIds)) {
        setCompletedAudioIds((prev) => mergeUnique(prev, incoming.completedAudioIds!));
      }
      if (Array.isArray(incoming.mockHistory)) {
        setMockHistory((prev) => mergeMockHistory(prev, incoming.mockHistory!));
      }
      if (incoming.lang === 'hi' || incoming.lang === 'en') {
        setLang(incoming.lang);
      }
      setUpdatedAt(Date.now());
    },
    [setLang]
  );

  // Import ?sync=... parameter from URL if present (cross-device zero-login transfer)
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const syncParam = url.searchParams.get('sync');
      if (syncParam) {
        const json = decodeBase64Url(syncParam);
        const parsed = JSON.parse(json) as Partial<ProgressState>;
        applyMergedSnapshot(parsed);
        url.searchParams.delete('sync');
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
        setSyncMessage('Synced from link!');
      }
    } catch {
      // ignore invalid sync param
    }
  }, [applyMergedSnapshot]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.revised, JSON.stringify(revisedUnits));
      window.localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(masteredIds));
      window.localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(completedTaskIds));
      window.localStorage.setItem(STORAGE_KEYS.audio, JSON.stringify(completedAudioIds));
      window.localStorage.setItem(STORAGE_KEYS.mock, JSON.stringify(mockHistory));
      window.localStorage.setItem(STORAGE_KEYS.updated, String(updatedAt));
    } catch {
      // ignore
    }
  }, [revisedUnits, masteredIds, completedTaskIds, completedAudioIds, mockHistory, updatedAt]);

  const pushToGist = useCallback(
    async (cfg: SyncConfig, snapshot: ProgressState): Promise<string | null> => {
      if (!cfg.token) return null;
      const headers: Record<string, string> = {
        Authorization: `Bearer ${cfg.token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      };
      const body = JSON.stringify({
        description: `UP TGT 2026 Progress Sync (${gistFilename})`,
        public: false,
        files: {
          [gistFilename]: {
            content: JSON.stringify(snapshot, null, 2)
          }
        }
      });

      const url = cfg.gistId
        ? `https://api.github.com/gists/${cfg.gistId}`
        : 'https://api.github.com/gists';
      const method = cfg.gistId ? 'PATCH' : 'POST';
      const res = await fetch(url, { method, headers, body });
      if (!res.ok) {
        throw new Error(`GitHub Gist HTTP ${res.status}`);
      }
      const data = await res.json();
      return data.id as string;
    },
    [gistFilename]
  );

  const pullAndMergeGist = useCallback(
    async (cfg: SyncConfig): Promise<{ gistId: string; ok: boolean }> => {
      if (!cfg.token) return { gistId: '', ok: false };
      setSyncStatus('syncing');
      isPullingRef.current = true;
      try {
        const headers: Record<string, string> = {
          Authorization: `Bearer ${cfg.token}`,
          Accept: 'application/vnd.github+json'
        };

        let targetGistId = cfg.gistId.trim();

        // If no gistId given, search user's gists for gistFilename
        if (!targetGistId) {
          const listRes = await fetch('https://api.github.com/gists?per_page=30', { headers });
          if (!listRes.ok) throw new Error(`HTTP ${listRes.status}`);
          const list = (await listRes.json()) as Array<{ id: string; files: Record<string, unknown> }>;
          const found = list.find((g) => g.files && gistFilename in g.files);
          if (found) targetGistId = found.id;
        }

        if (targetGistId) {
          const res = await fetch(`https://api.github.com/gists/${targetGistId}`, { headers });
          if (res.ok) {
            const gist = await res.json();
            const fileObj = gist.files?.[gistFilename];
            if (fileObj?.content) {
              const remote = JSON.parse(fileObj.content) as Partial<ProgressState>;
              applyMergedSnapshot(remote);
            }
          }
        }

        const snapshot = buildSnapshot();
        const finalGistId = (await pushToGist({ ...cfg, gistId: targetGistId }, snapshot)) || targetGistId;
        const nextCfg: SyncConfig = { ...cfg, gistId: finalGistId, lastSyncedAt: Date.now() };
        setSyncConfig(nextCfg);
        window.localStorage.setItem(STORAGE_KEYS.syncCfg, JSON.stringify(nextCfg));
        setSyncStatus('synced');
        setSyncMessage('Cloud synced');
        return { gistId: finalGistId, ok: true };
      } catch (err) {
        setSyncStatus('error');
        setSyncMessage(err instanceof Error ? err.message : 'Sync failed');
        return { gistId: cfg.gistId, ok: false };
      } finally {
        isPullingRef.current = false;
      }
    },
    [applyMergedSnapshot, buildSnapshot, gistFilename, pushToGist]
  );

  // Initial pull if token is already configured
  useEffect(() => {
    if (syncConfig.token) {
      void pullAndMergeGist(syncConfig);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced auto-push on progress change when connected
  useEffect(() => {
    if (!syncConfig.token || isPullingRef.current) return;
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(async () => {
      try {
        setSyncStatus('syncing');
        const id = await pushToGist(syncConfig, buildSnapshot());
        const nextCfg: SyncConfig = {
          ...syncConfig,
          gistId: id || syncConfig.gistId,
          lastSyncedAt: Date.now()
        };
        setSyncConfig(nextCfg);
        window.localStorage.setItem(STORAGE_KEYS.syncCfg, JSON.stringify(nextCfg));
        setSyncStatus('synced');
        setSyncMessage('Cloud synced');
      } catch {
        setSyncStatus('error');
      }
    }, 1500);
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [revisedUnits, masteredIds, completedTaskIds, completedAudioIds, mockHistory, lang, syncConfig, pushToGist, buildSnapshot]);

  const toggleItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setUpdatedAt(Date.now());
  };

  const toggleRevisedUnit = (id: string) => toggleItem(setRevisedUnits, id);
  const toggleMasteredCard = (id: string) => toggleItem(setMasteredIds, id);
  const toggleCompletedTask = (id: string) => toggleItem(setCompletedTaskIds, id);
  const markAudioCompleted = (id: string) => {
    setCompletedAudioIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setUpdatedAt(Date.now());
  };
  const addMockHistory = (entry: MockHistoryEntry) => {
    setMockHistory((prev) => [...prev.slice(-29), entry]);
    setUpdatedAt(Date.now());
  };

  const saveSyncConfig = async (cfg: SyncConfig) => {
    setSyncConfig(cfg);
    window.localStorage.setItem(STORAGE_KEYS.syncCfg, JSON.stringify(cfg));
    if (!cfg.token) {
      setSyncStatus('local');
      return true;
    }
    const res = await pullAndMergeGist(cfg);
    return res.ok;
  };

  const disconnectSync = () => {
    const empty = { token: '', gistId: '' };
    setSyncConfig(empty);
    window.localStorage.removeItem(STORAGE_KEYS.syncCfg);
    setSyncStatus('local');
    setSyncMessage('');
  };

  const syncNow = async () => {
    if (!syncConfig.token) return false;
    const res = await pullAndMergeGist(syncConfig);
    return res.ok;
  };

  const createSyncLink = () => {
    const code = encodeBase64Url(JSON.stringify(buildSnapshot()));
    const url = new URL(window.location.href);
    url.searchParams.set('sync', code);
    return url.toString();
  };

  const exportSyncCode = () => encodeBase64Url(JSON.stringify(buildSnapshot()));

  const importSyncCode = (code: string) => {
    try {
      const cleaned = code.trim().replace(/^.*sync=/, '').split('&')[0];
      const parsed = JSON.parse(decodeBase64Url(cleaned)) as Partial<ProgressState>;
      applyMergedSnapshot(parsed);
      return true;
    } catch {
      return false;
    }
  };

  const exportJson = () => JSON.stringify(buildSnapshot(), null, 2);

  const importJson = (raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      applyMergedSnapshot(parsed);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        revisedUnits,
        masteredIds,
        completedTaskIds,
        completedAudioIds,
        mockHistory,
        toggleRevisedUnit,
        toggleMasteredCard,
        toggleCompletedTask,
        markAudioCompleted,
        addMockHistory,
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
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
