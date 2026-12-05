import { useLanguage } from '../../i18n/LanguageContext.jsx';
import SectionHead from '../common/SectionHead.jsx';
import Rich from '../common/Rich.jsx';

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead num="01" id="about-title">
          {t('aboutLabel')}
        </SectionHead>

        <div className="about__grid">
          <p className="about__statement reveal">
            <Rich text={t('aboutStatement')} />
          </p>

          <figure className="about__figure reveal">
            <div className="about__img">
              <img src="img/portrait-2.jpg" width="900" height="1125" loading="lazy" alt={t('aboutImgAlt')} data-speed="0.06" />
            </div>
            <figcaption className="mono">{t('aboutFig')}</figcaption>
          </figure>

          <div className="about__text">
            <p className="reveal">{t('aboutP1')}</p>
            <p className="reveal">{t('aboutP2')}</p>

            <dl className="facts reveal">
              {t('facts').map(([k, v]) => (
                <div key={k}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ol className="principles">
          {t('principles').map(([title, desc], i) => (
            <li className="principle reveal" key={title} style={{ '--d': i }}>
              <span className="principle__num mono">/0{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
