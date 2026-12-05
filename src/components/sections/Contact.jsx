import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { CONTACT } from '../../data/content.js';
import SectionHead from '../common/SectionHead.jsx';
import RevealLines from '../common/RevealLines.jsx';
import ArrowIcon from '../common/ArrowIcon.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';

const SOCIALS = [
  { key: 'in', name: 'LinkedIn', handle: '/mohamed-abdelwahab-dev', href: CONTACT.linkedin },
  { key: 'gh', name: 'GitHub', handle: '@m7md-3bdo', href: CONTACT.github },
];

export default function Contact() {
  const { t } = useLanguage();
  const [toast, setToast] = useState('');
  const emailRef = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2600);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      showToast(t('copied'));
    } catch {
      // Clipboard unavailable: select the address so it can be copied manually.
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      showToast(t('copyFailed'));
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead num="05" as="p">
          {t('contactLabel')}
        </SectionHead>

        <h2 className="contact__title reveal" id="contact-title">
          <RevealLines lines={t('contactTitle')} />
        </h2>

        <div className="contact__grid">
          <p className="contact__text reveal">{t('contactText')}</p>

          {/* Primary: WhatsApp */}
          <div className="contact__wa reveal">
            <span className="mono contact__k">
              <span className="dot" aria-hidden="true" /> {t('waK')}
            </span>
            <a className="contact__number" href={CONTACT.whatsappLink(t('waMessage'))} target="_blank" rel="noopener noreferrer" dir="ltr">
              {CONTACT.whatsappDisplay}
            </a>
            <a className="btn btn--lime btn--big" href={CONTACT.whatsappLink(t('waMessage'))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>{t('waBtn')}</span>
              <ArrowIcon />
            </a>
          </div>
        </div>

        {/* Secondary: email */}
        <div className="contact__mail reveal">
          <span className="mono contact__k">{t('emailK')}</span>
          <a className="contact__email" href={`mailto:${CONTACT.email}`} ref={emailRef} dir="ltr">
            {CONTACT.email}
          </a>
          <button className="btn btn--ghost btn--small" type="button" onClick={copyEmail}>
            <span>{t('copyEmail')}</span>
          </button>
        </div>

        <ul className="socials reveal">
          {SOCIALS.map((s) => (
            <li key={s.key}>
              <a className="social" href={s.href} target="_blank" rel="noopener noreferrer">
                <span className="mono social__k">{s.key}</span>
                <span className="social__name">{s.name}</span>
                <span className="social__handle" dir="ltr">
                  {s.handle}
                </span>
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={`toast${toast ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </section>
  );
}
