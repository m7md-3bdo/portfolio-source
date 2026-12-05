import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations.js';

const STORAGE_KEY = 'ma-lang';
const LanguageContext = createContext(null);

function getInitialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    /* storage may be blocked — fall back to English */
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = translations[lang].metaTitle;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);

  /** UI string lookup: t('navHome') */
  const t = useCallback((key) => translations[lang][key] ?? translations.en[key] ?? key, [lang]);

  /** Pick the right language from a bilingual data object: pick({ en, ar }) */
  const pick = useCallback((value) => (value && typeof value === 'object' ? value[lang] ?? value.en : value), [lang]);

  const value = useMemo(() => ({ lang, isRTL: lang === 'ar', setLang, toggle, t, pick }), [lang, toggle, t, pick]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
