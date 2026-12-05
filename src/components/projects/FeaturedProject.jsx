import { useLanguage } from '../../i18n/LanguageContext.jsx';
import BrowserMockup from './BrowserMockup.jsx';
import ExternalLink from '../common/ExternalLink.jsx';
import Tags from '../common/Tags.jsx';

export default function FeaturedProject({ project, index }) {
  const { t, pick } = useLanguage();
  const num = String(index + 1).padStart(2, '0');
  const titleId = `${project.id}-title`;

  return (
    <article className={`work work--${project.layout}`} aria-labelledby={titleId}>
      <div className="work__media reveal reveal--clip">
        <BrowserMockup
          href={project.live}
          url={project.url}
          image={project.image}
          altImage={project.altImage}
          alt={pick(project.alt)}
          label={`${t('openLive')} ${project.title}`}
        />
      </div>

      <div className="work__info">
        <div className="work__top reveal">
          <span className="work__num" aria-hidden="true">
            {num}
          </span>
          <span className="work__type mono">{t(project.type === 'client' ? 'typeClient' : 'typePersonal')}</span>
        </div>

        <h3 className="work__title reveal" id={titleId} dir="ltr">
          {project.title}
          {project.titleSoft && <span className="work__title-soft"> {project.titleSoft}</span>}
        </h3>

        <p className="work__desc reveal">{pick(project.desc)}</p>

        <ul className="work__features reveal">
          {project.features.map((f) => (
            <li key={f.en}>{pick(f)}</li>
          ))}
        </ul>

        {project.tech && (
          <div className="reveal">
            <Tags items={project.tech} small label={t('techLabel')} />
          </div>
        )}

        <div className="work__links reveal">
          <ExternalLink href={project.live}>{t('liveDemo')}</ExternalLink>
          {project.code && <ExternalLink href={project.code}>{t('viewCode')}</ExternalLink>}
        </div>
      </div>
    </article>
  );
}
