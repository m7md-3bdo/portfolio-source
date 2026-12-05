import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { CONTACT } from '../../data/content.js';
import { useCairoClock } from '../../hooks/useMotion.js';
import RevealLines from '../common/RevealLines.jsx';
import ArrowIcon from '../common/ArrowIcon.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import PortraitShatter from './PortraitShatter.jsx';

export default function Hero() {
  const { t, lang } = useLanguage();
  const time = useCairoClock(lang);

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__guides" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="container hero__grid">
        <p className="eyebrow hero__eyebrow">
          <span className="dot" aria-hidden="true" />
          <span>{t('heroEyebrow')}</span>
        </p>

        {/* key replays the line animation when the language changes */}
        <h1 className="hero__title" id="hero-title" key={lang}>
          <RevealLines lines={t('heroTitle')} />
        </h1>

        <div className="hero__body">
          <p className="hero__tagline">{t('heroTagline')}</p>
          <div className="hero__ctas">
            <a className="btn btn--lime" href="#projects">
              <span>{t('heroCta1')}</span>
              <ArrowIcon direction="down" />
            </a>
            <a className="btn btn--ghost" href={CONTACT.whatsappLink(t('waMessage'))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>{t('heroCta2')}</span>
            </a>
          </div>
        </div>

        <figure className="hero__portrait">
          <div className="portrait-frame">
            <span className="corner corner--tl" aria-hidden="true" />
            <span className="corner corner--br" aria-hidden="true" />
            <div className="portrait-frame__img">
              <PortraitShatter src="img/portrait.webp" width={1536} height={1024} alt={t('portraitAlt')} />
            </div>
          </div>
          <figcaption className="hero__caption mono">
            <img src="img/brand/ma-logo-256.png" width="34" height="34" alt="" aria-hidden="true" />
            <span className="hero__hint">{t('shatterHint')}</span>
            <span>{t('heroCaption')}</span>
          </figcaption>
        </figure>

        <div className="hero__bottom">
          <a className="scroll-cue" href="#about">
            <span className="scroll-cue__line" aria-hidden="true" />
            <span>{t('scroll')}</span>
          </a>
          <p className="hero__time mono">
            <span>{t('localTime')}</span>
            <time className="clock">{time}</time>
          </p>
        </div>
      </div>
    </section>
  );
}
