import { SOCIAL_LINKS } from '../data/site';
import { useLanguage } from '../i18n/useLanguage';
import SocialLinks from './SocialLinks';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-deep border-t border-surface py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <p className="text-ink-link font-bold text-xl">GJ<span className="text-ink-bright">Portfolio</span></p>
            <p className="text-ink-muted mt-2">{t.footer.tagline}</p>
          </div>

          <SocialLinks
            links={SOCIAL_LINKS}
            size={20}
            className="flex space-x-6"
            linkClassName="text-ink-muted hover:text-ink-link transition-colors"
          />
        </div>

        <div className="border-t border-surface mt-8 pt-8 text-center md:text-left">
          <p className="text-ink-faint text-sm">
            {t.footer.rights(new Date().getFullYear())}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
