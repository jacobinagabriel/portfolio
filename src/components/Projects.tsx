import { useRef, type MouseEvent } from 'react';
import { ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useInView, revealClasses } from '../hooks/useInView';
import { projects, type Project } from '../data/projects';
import { useLanguage } from '../i18n/useLanguage';
import SectionHeader from './SectionHeader';

const ProjectCard = ({ project }: { project: Project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(cardRef, { threshold: 0.1 });
  const navigate = useNavigate();
  const { lang, t } = useLanguage();

  const handleDemoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (project.isInternalDemo) {
      e.preventDefault();
      navigate(project.demoLink);
    }
  };

  return (
    <div
      ref={cardRef}
      className={`bg-surface rounded-lg overflow-hidden shadow-lg hover:shadow-2xl ease-out ${revealClasses(isVisible)}`}
    >
      <div className="relative">
        <img
          src={project.image}
          alt={project.title[lang]}
          className="w-full h-48 object-cover transition-transform duration-500 ease-out hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-70"></div>
        <span className="absolute top-3 left-3 text-xs font-mono uppercase tracking-wide bg-accent text-ink-inverse px-2 py-1 rounded">
          {t.projects.mockBadge}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-ink-bright mb-2">{project.title[lang]}</h3>
        <p className="text-ink-muted mb-4">{project.description[lang]}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs bg-patroclus-bark/50 text-ink-warm px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex justify-end mt-4">
          <a
            href={project.demoLink}
            onClick={handleDemoClick}
            target={project.isInternalDemo ? undefined : '_blank'}
            rel={project.isInternalDemo ? undefined : 'noopener noreferrer'}
            className="text-ink-link hover:text-ink-bright flex items-center space-x-1 transition-colors"
          >
            <span>{t.projects.liveDemo}</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-20 bg-abyss relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t.projects.title}>{t.projects.intro}</SectionHeader>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
