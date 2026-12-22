import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, SOCIAL_LINKS } from '../data/site';
import { useLanguage } from '../i18n/useLanguage';
import LanguageToggle from './LanguageToggle';
import SocialLinks from './SocialLinks';

const Navbar = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-deep/90 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-ink-link font-bold text-xl">GJ<span className="text-ink-bright">Portfolio</span></span>
          </div>

          {/* Desktop menu */}
          <div className="hidden lg:block">
            <div className="ml-4 flex items-center space-x-4">
              {NAV_SECTIONS.map((id) => (
                <button key={id} onClick={() => scrollToSection(id)} className="text-ink hover:text-ink-link transition-colors px-3 py-2">
                  {t.nav[id]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <SocialLinks
              links={SOCIAL_LINKS}
              size={27}
              className="hidden lg:flex items-center space-x-4"
              linkClassName="text-ink hover:text-ink-link transition-colors"
            />

            <LanguageToggle />

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-ink hover:text-ink-bright focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-surface shadow-xl">
          {NAV_SECTIONS.map((id) => (
            <button key={id} onClick={() => scrollToSection(id)} className="block w-full text-left text-ink hover:text-ink-link px-3 py-2 rounded-md">
              {t.nav[id]}
            </button>
          ))}

          <SocialLinks
            links={SOCIAL_LINKS}
            size={20}
            className="flex space-x-4 px-3 py-2"
            linkClassName="text-ink hover:text-ink-link"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
