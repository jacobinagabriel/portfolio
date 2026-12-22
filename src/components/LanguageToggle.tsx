import { LANGS, LANG_TAG } from '../i18n/lang';
import { useLanguage } from '../i18n/useLanguage';

// Each option is written in its own language, so a visitor can find theirs
const OPTIONS = {
  en: { short: 'EN', name: 'English' },
  pt: { short: 'PT', name: 'Português' },
} as const;

const LanguageToggle = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-md border border-accent/40 overflow-hidden text-xs font-semibold">
      {LANGS.map((option) => {
        const active = option === lang;
        return (
          <button
            key={option}
            type="button"
            lang={LANG_TAG[option]}
            aria-label={OPTIONS[option].name}
            aria-pressed={active}
            onClick={() => setLang(option)}
            className={`px-2 py-1 transition-colors ${
              active ? 'bg-accent text-ink-inverse' : 'text-ink-muted hover:text-ink-link'
            }`}
          >
            {OPTIONS[option].short}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
