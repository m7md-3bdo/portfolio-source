import { useLanguage } from '../../i18n/LanguageContext.jsx';
import ExternalLink from '../common/ExternalLink.jsx';
import Tags from '../common/Tags.jsx';

export default function MoreProject({ project }) {
  const { t, pick, lang } = useLanguage();
  const title = pick(project.title);

  return (
    <article className={`mini reveal${project.wide ? ' mini--wide' : ''}`}>
      <a className="mini__media" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${t('openLive')} ${title}`}>
        <img src={project.image.src} width={project.image.w} height={project.image.h} loading="lazy" decoding="async" alt={pick(project.alt)} />
      </a>
      <div className="mini__body">
        <div className="mini__row">
          <h4 className="mini__title">
            {title}
            {project.subtitle && lang === 'en' && (
              <span className="mini__ar" lang="ar" dir="rtl">
                {project.subtitle}
              </span>
            )}
            {project.subtitle && lang === 'ar' && <span className="mini__ar">«{project.subtitle}»</span>}
          </h4>
          <span className="mono mini__num">{project.num}</span>
        </div>
        <p>{pick(project.desc)}</p>
        <Tags items={project.tech} small label={t('techLabel')} />
        <div className="work__links">
          <ExternalLink href={project.live}>{t('liveDemo')}</ExternalLink>
          {project.code && <ExternalLink href={project.code}>{t('viewCode')}</ExternalLink>}
        </div>
      </div>
    </article>
  );
}
