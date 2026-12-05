import { useEffect, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { CONTACT } from '../../data/content.js';

export default function MobileMenu({ open, onClose, sections, labels, active }) {
  const { t } = useLanguage();
  const firstLink = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('no-scroll');
    firstLink.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`mobile-menu${open ? ' is-open' : ''}`} id="mobile-menu" aria-hidden={!open} inert={!open}>
      <nav aria-label={t('navLabel')}>
        <ol className="mobile-menu__list">
          {sections.map((id, i) => (
            <li key={id} style={{ '--i': i }}>
              <a ref={i === 0 ? firstLink : undefined} href={`#${id}`} onClick={onClose} className={active === id ? 'is-active' : undefined}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span>{t(labels[id])}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mobile-menu__foot">
        <a className="mobile-menu__wa" href={CONTACT.whatsappLink(t('waMessage'))} target="_blank" rel="noopener noreferrer">
          WhatsApp · <span dir="ltr">{CONTACT.whatsappDisplay}</span>
        </a>
        <a href={`mailto:${CONTACT.email}`} dir="ltr">
          {CONTACT.email}
        </a>
        <div className="mobile-menu__social">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
