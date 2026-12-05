import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { JOURNEY } from '../../data/content.js';
import SectionHead from '../common/SectionHead.jsx';
import Rich from '../common/Rich.jsx';
import ExternalLink from '../common/ExternalLink.jsx';

export default function Journey() {
  const { t, pick } = useLanguage();

  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHead num="04" id="journey-title">
          {t('journeyLabel')}
        </SectionHead>

        <div className="journey__grid">
          <div className="journey__aside">
            <p className="journey__big reveal">
              <Rich text={t('journeyBig')} />
            </p>
            <p className="journey__note reveal">{t('journeyNote')}</p>
          </div>

          <ol className="timeline">
            {JOURNEY.map((step) => (
              <li className="step reveal" key={step.title.en}>
                <span className="step__dot" aria-hidden="true" />
                <span className={`mono step__tag${step.live ? ' step__tag--live' : ''}`}>{pick(step.tag)}</span>
                <h3>{pick(step.title)}</h3>
                {step.sub && <p className="step__sub">{pick(step.sub)}</p>}
                <p>{pick(step.desc)}</p>
                {step.links && (
                  <div className="step__links">
                    {step.links.map((l) => (
                      <ExternalLink key={l.href} href={l.href}>
                        {pick(l.label)}
                      </ExternalLink>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
