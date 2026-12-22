export const LANGS = ['en', 'pt'] as const;

export type Lang = (typeof LANGS)[number];

// A piece of content written once per language
export type Localized = Record<Lang, string>;

// BCP 47 tags, for <html lang> and Intl formatting
export const LANG_TAG: Record<Lang, string> = {
  en: 'en',
  pt: 'pt-BR',
};
