import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGS, LANG_TAG, type Lang } from './lang';
import { translations } from './translations';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'lang';

// A choice made on this device wins; otherwise follow the browser, so
// Portuguese-speaking visitors land on the Portuguese site
function initialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (LANGS.includes(stored as Lang)) return stored as Lang;
  return navigator.languages.some((tag) => tag.toLowerCase().startsWith('pt')) ? 'pt' : 'en';
}

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = LANG_TAG[lang];
    document.title = t.documentTitle;
  }, [lang, t]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
