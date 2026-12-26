import { FaBook, FaChalkboard, FaExternalLinkAlt, FaFlask, FaGithub, FaLayerGroup, FaPalette, FaRobot } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { TechIcon } from '../components/TechLogo.jsx';
import { featuredProjects, additionalProjects } from '../data/portfolio.js';

const logoLabel = {
  javascript: 'JavaScript',
  react: 'React',
  nodejs: 'Node.js',
  express: 'Express.js',
  mysql: 'MySQL',
  tailwind: 'Tailwind',
  python: 'Python',
  java: 'Java',
  canva: 'Canva',
  figma: 'Figma',
};

const cardTheme = {
  lavender: {
    bar: 'from-[#6d4de3] via-[#7c6ae6] to-[#5a8af2]',
    glow: 'bg-[#ebe6ff]/70',
    iconBg: '#f0ecff',
    iconColor: '#6d4de3',
    tagClass: 'tag',
  },
  blue: {
    bar: 'from-[#3b82f6] via-[#5a8af2] to-[#34c9a3]',
    glow: 'bg-[#e8f2ff]/70',
    iconBg: '#ebf3ff',
    iconColor: '#3b82f6',
    tagClass: 'tag-blue',
  },
  peach: {
    bar: 'from-[#ff9f8a] via-[#ffb088] to-[#8b7bd8]',
    glow: 'bg-[#fff0eb]/70',
    iconBg: '#fff1ef',
    iconColor: '#e86a5a',
    tagClass: 'tag-coral',
  },
  mint: {
    bar: 'from-[#34c9a3] via-[#5a8af2] to-[#6d4de3]',
    glow: 'bg-[#eafaf5]/70',
    iconBg: '#ecfaf6',
    iconColor: '#1a9e7a',
    tagClass: 'tag-mint',
  },
};

const projectIcon = {
  municipalhub: FaLayerGroup,
  fluidintellect: FaFlask,
  iamwithyou: FaRobot,
  'library-management': FaBook,
  lookbooks: FaPalette,
  'presentation-designs': FaChalkboard,
  'uiux-designs': FaLayerGroup,
};

function getTheme(key) {
  return cardTheme[key] || cardTheme.lavender;
}

function ProjectScreenshot({ project }) {
  if (!project.screenshot) return null;
  return (
    <div className="relative h-44 sm:h-48 overflow-hidden bg-[#f5f2ff] border-b border-[#efebfa]">
      <img
        src={project.screenshot}
        alt={`${project.title} project screenshot`}
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
}

function TechTags({ logos = [], stack = [], covered = [] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {logos.map((logo) => (
        <span key={logo} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#faf9ff] border border-[#ece8f8] transition-colors duration-300 group-hover:border-[#d7cffc]">
          <TechIcon id={logo} size={14} />
          <span className="text-[11px] font-semibold text-ink-soft">{logoLabel[logo] || logo}</span>
        </span>
      ))}
      {stack.filter((item) => !covered.includes(item)).map((tech) => (
        <span key={tech} className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#faf9ff] border border-[#ece8f8] text-[11px] font-semibold text-ink-soft transition-colors duration-300 group-hover:border-[#d7cffc]">
          {tech}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ project }) {
  if (!project.repo && !project.demo) return null;
  return (
    <div className="mt-4 pt-4 border-t border-[#efebfa] flex flex-wrap items-center gap-3">
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary !py-2 !px-4 !text-[12px]"
          aria-label={`View ${project.title} live demo`}
          title={`View ${project.title} live demo`}
        >
          Live Demo
          <FaExternalLinkAlt size={12} />
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline !py-2 !px-4 !text-[12px]"
          aria-label={`View ${project.title} code on GitHub`}
          title={`View ${project.title} code on GitHub`}
        >
          <FaGithub size={14} />
          View Code
        </a>
      )}
      {project.repoNote && <span className="text-[11px] text-ink-muted">{project.repoNote}</span>}
    </div>
  );
}

function FeaturedProjectCard({ project, index }) {
  const theme = getTheme(project.accent);
  const Icon = projectIcon[project.id] || FaLayerGroup;

  return (
    <Reveal delay={index * 100} className="h-full">
      <article className="card card-lift h-full overflow-hidden group flex flex-col relative">
        <div className={`h-1 bg-gradient-to-r ${theme.bar}`} aria-hidden="true" />
        <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl opacity-60 transition-transform duration-700 group-hover:scale-125 pointer-events-none ${theme.glow}`} aria-hidden="true" />
        <ProjectScreenshot project={project} />

        <div className="relative p-6 sm:p-7 flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className={theme.tagClass}>{project.category}</span>
              {project.status && (
                <span className="tag bg-[#fff7f1] text-[#c96a3a] border border-[#fde6d8]">{project.status}</span>
              )}
            </div>
            <div
              className="icon-box transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundColor: theme.iconBg, color: theme.iconColor }}
              aria-hidden="true"
            >
              <Icon size={18} />
            </div>
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-2">{project.context}</p>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink leading-tight">{project.title}</h3>
          <p className="body-text text-[14px] mt-3 leading-relaxed">{project.summary}</p>

          <div className="mt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-3">My contribution</p>
            <ul className="space-y-2.5">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] text-ink-soft leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-6">
            <div className="pt-5 border-t border-[#efebfa]">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-3">Built with</p>
              <TechTags
                logos={project.logos}
                stack={project.stack}
                covered={['JavaScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'Sequelize', 'Tailwind CSS', 'Python']}
              />
            </div>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function MoreProjectCard({ project, index }) {
  const theme = getTheme(project.theme);
  const Icon = projectIcon[project.id] || FaLayerGroup;

  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="card card-lift h-full overflow-hidden group flex flex-col relative">
        <div className={`h-1 bg-gradient-to-r ${theme.bar}`} aria-hidden="true" />
        <div className={`absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-60 transition-transform duration-700 group-hover:scale-125 pointer-events-none ${theme.glow}`} aria-hidden="true" />
        <ProjectScreenshot project={project} />

        <div className="relative p-5 sm:p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className={theme.tagClass}>{project.category}</span>
            <div
              className="icon-box transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundColor: theme.iconBg, color: theme.iconColor }}
              aria-hidden="true"
            >
              <Icon size={16} />
            </div>
          </div>

          <h3 className="font-display text-lg font-extrabold text-ink leading-snug">{project.title}</h3>
          <p className="text-[13px] text-ink-soft mt-2 leading-relaxed">{project.description}</p>

          <p className="mt-4 text-[12px] text-ink-soft flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: theme.iconColor }} />
            <span>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted mr-1.5">My role</span>
              {project.role}
            </span>
          </p>

          <div className="mt-auto pt-5">
            <div className="pt-4 border-t border-[#efebfa]">
              <TechTags logos={project.logos} stack={project.stack} covered={['Java', 'Canva', 'Figma']} />
            </div>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

const Projects = () => (
  <section id="projects" className="section-shell bg-white relative">
    <div className="absolute top-20 right-0 w-80 h-80 bg-[#ede8ff]/50 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
    <div className="shell relative">
      <SectionHeading
        index="06"
        eyebrow="Projects"
        title={<>Things I&apos;ve <span className="gradient-text">built & contributed to.</span></>}
        subtitle="Real projects from internships, collaboration, and personal learning — each one taught me something new."
      />

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <Reveal delay={100} className="mt-16">
        <div className="flex items-center gap-3 mb-7">
          <div className="h-px flex-1 bg-[#ece8f8]" />
          <h3 className="font-display text-sm font-bold text-ink-muted uppercase tracking-[0.16em]">More projects</h3>
          <div className="h-px flex-1 bg-[#ece8f8]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {additionalProjects.map((project, index) => (
            <MoreProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default Projects;
