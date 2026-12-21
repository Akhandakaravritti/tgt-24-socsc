import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLang = 'hi' | 'en';

interface LanguageContextValue {
  lang: AppLang;
  setLang: (l: AppLang) => void;
  toggleLang: () => void;
  t: (hi: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'hi',
  setLang: () => {},
  toggleLang: () => {},
  t: (hi) => hi
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<AppLang>(() => {
    try {
      const saved = window.localStorage.getItem('tgt24_lang');
      return saved === 'en' ? 'en' : 'hi';
    } catch {
      return 'hi';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('tgt24_lang', lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
  const t = (hi: string, en: string) => (lang === 'hi' ? hi : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
