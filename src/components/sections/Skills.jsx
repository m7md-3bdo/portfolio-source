import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { SKILL_GROUPS } from '../../data/content.js';
import SectionHead from '../common/SectionHead.jsx';
import Rich from '../common/Rich.jsx';
import Tags from '../common/Tags.jsx';
import CodeCard from './CodeCard.jsx';

export default function Skills() {
  const { t, pick } = useLanguage();

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead num="02" id="skills-title">
          {t('skillsLabel')}
        </SectionHead>

        <div className="skills__intro">
          <p className="skills__lead reveal">
            <Rich text={t('skillsLead')} />
          </p>
          <CodeCard />
        </div>

        <ul className="skill-rows">
          {SKILL_GROUPS.map((group) => (
            <li className={`skill-row reveal${group.soft ? ' skill-row--soft' : ''}`} key={group.id}>
              <span className="skill-row__num mono">{group.id}</span>
              <div className="skill-row__head">
                <h3>{pick(group.title)}</h3>
                <p>{pick(group.note)}</p>
              </div>
              <Tags items={group.items} soft={group.soft} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
