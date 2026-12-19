import React, { createContext, useContext, useState, useEffect } from 'react';
import type { BilingualString, LanguageMode } from '../data/schema';

interface LanguageContextValue {
  lang: LanguageMode;
  setLang: (mode: LanguageMode) => void;
  t: (text: BilingualString) => string;
}

const STORAGE_KEY = 'arthapatha_lang_mode_v1';

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'kn' || saved === 'both') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'both';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
  }, [lang]);

  const setLang = (mode: LanguageMode) => setLangState(mode);

  const t = (text: BilingualString) => (lang === 'kn' ? text.kn : text.en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}

export function formatINR(value: number, decimals = 0): string {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);
  return `${value < 0 ? '-' : ''}₹${formatted}`;
}
