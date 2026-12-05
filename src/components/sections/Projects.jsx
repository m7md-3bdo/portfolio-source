import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { FEATURED_PROJECTS, MORE_PROJECTS } from '../../data/content.js';
import SectionHead from '../common/SectionHead.jsx';
import Rich from '../common/Rich.jsx';
import FeaturedProject from '../projects/FeaturedProject.jsx';
import MoreProject from '../projects/MoreProject.jsx';

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead num="03" id="projects-title">
          {t('projectsLabel')}
        </SectionHead>

        <p className="projects__lead reveal">
          <Rich text={t('projectsLead')} />
        </p>

        {FEATURED_PROJECTS.map((project, i) => (
          <FeaturedProject key={project.id} project={project} index={i} />
        ))}

        <div className="more">
          <header className="more__head reveal">
            <h3 className="more__title">{t('moreTitle')}</h3>
            <p>{t('moreDesc')}</p>
          </header>
          <div className="more__grid">
            {MORE_PROJECTS.map((project) => (
              <MoreProject key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
