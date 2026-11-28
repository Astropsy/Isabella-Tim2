import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  TRANSLATIONS,
  type SupportedLang,
  type TranslationBundle,
} from './translations';

const STORAGE_KEY = 'isabella_tim_lang';

function normalizeLang(raw: string | null | undefined): SupportedLang | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (lower.startsWith('es')) return 'es';
  if (lower.startsWith('pt')) return 'pt';
  if (lower.startsWith('zh') || lower.startsWith('cn')) return 'cn';
  if (lower.startsWith('en')) return 'en';
  return null;
}

function detectInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return 'en';

  // 1. Explicit URL parameter override (?lang=es or ?lang=pt or ?lang=en)
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get('lang'));
    if (fromQuery) return fromQuery;
  } catch {
    // ignore URL parsing issues
  }

  // 2. Saved manual user preference
  try {
    const saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // ignore storage access issues
  }

  // 3. Automatic browser/device locale detection (e.g. es-AR, pt-BR)
  try {
    const candidates =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    for (const candidate of candidates) {
      const matched = normalizeLang(candidate);
      if (matched) return matched;
    }
  } catch {
    // ignore navigator access issues
  }

  return 'en';
}

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (next: SupportedLang) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<SupportedLang>(detectInitialLang);

  const setLang = (next: SupportedLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
  }, [t]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
