import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { NAV_SECTIONS } from '../../data/content.js';
import { useActiveSection, useHeaderScroll } from '../../hooks/useMotion.js';
import LanguageSwitch from './LanguageSwitch.jsx';
import MobileMenu from './MobileMenu.jsx';

const NAV_KEYS = {
  home: 'navHome',
  about: 'navAbout',
  skills: 'navSkills',
  projects: 'navProjects',
  journey: 'navJourney',
  contact: 'navContact',
};

export default function Header() {
  const { t } = useLanguage();
  const active = useActiveSection(NAV_SECTIONS);
  const { scrolled, hidden } = useHeaderScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Close the mobile menu if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const className = ['site-header', scrolled && 'is-scrolled', hidden && !menuOpen && 'is-hidden', menuOpen && 'is-menu-open']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={className}>
        <div className="site-header__inner">
          <a className="brand" href="#home" aria-label={t('brandLabel')}>
            <img className="brand__logo" src="img/brand/ma-logo-256.png" width="44" height="44" alt="" />
            <span className="brand__name" dir="ltr">
              Mohamed<span className="brand__name-2"> Abdelwahab</span>
            </span>
          </a>

          <nav className="nav" aria-label={t('navLabel')}>
            <ul className="nav__list">
              {NAV_SECTIONS.map((id) => (
                <li key={id}>
                  <a className={`nav__link${active === id ? ' is-active' : ''}`} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                    {t(NAV_KEYS[id])}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <LanguageSwitch />
            <a className="btn btn--small btn--lime header-cta" href="#contact">
              {t('navCta')}
            </a>
            <button
              className={`menu-btn${menuOpen ? ' is-open' : ''}`}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('menuClose') : t('menuOpen')}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="menu-btn__bar" />
              <span className="menu-btn__bar" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} sections={NAV_SECTIONS} labels={NAV_KEYS} active={active} />
    </>
  );
}
