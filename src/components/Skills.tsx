import { useRef } from 'react';
import { useInView, revealClasses } from '../hooks/useInView';
import { skillCategories, type Proficiency, type Skill } from '../data/skills';
import { useLanguage } from '../i18n/useLanguage';
import SectionHeader from './SectionHeader';

const PROFICIENCY_STYLES: Record<Proficiency, string> = {
  Expert: 'bg-patroclus-sage/60 text-ink-bright',
  Advanced: 'bg-patroclus-pine/55 text-ink-link',
  Intermediate: 'bg-patroclus-bark/60 text-ink-warm',
  Beginner: 'bg-patroclus-taupe/50 text-ink-muted',
};

const SkillCard = ({ logo, name, proficiency }: Skill) => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 p-3 bg-raised rounded-lg transition-all duration-300 hover:bg-raised/80">
      <div className="flex items-center min-w-0">
        <img src={logo} alt={t.skills.logoAlt(name)} className="w-8 h-8 object-contain flex-shrink-0" />
        <span className="text-ink-bright font-medium px-3 min-w-0 break-words">{name}</span>
      </div>
      <span className={`text-sm px-2 py-1 rounded flex-shrink-0 whitespace-nowrap ml-auto ${PROFICIENCY_STYLES[proficiency]}`}>
        {t.skills.proficiency[proficiency]}
      </span>
    </div>
  );
};

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useInView(sectionRef, { threshold: 0.1 });
  const { lang, t } = useLanguage();

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-abyss relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t.skills.title}>{t.skills.intro}</SectionHeader>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title.en}
              className={`bg-surface p-6 rounded-lg shadow-lg ${revealClasses(isVisible)}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <h3 className="text-xl font-semibold text-ink-bright mb-6 border-b border-accent/20 pb-2">
                {category.title[lang]}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
