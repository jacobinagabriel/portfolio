import { createContext, useContext } from 'react';
import type { Lang } from './lang';
import type { Dictionary } from './translations';

export type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  // Interface copy in the current language
  t: Dictionary;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return value;
}
