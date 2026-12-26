import { FaBook, FaChalkboard, FaFlask, FaGithub, FaLayerGroup, FaPalette, FaRobot } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { TechIcon } from '../components/TechLogo.jsx';
import { featuredProjects, additionalProjects } from '../data/portfolio.js';

const previewMeta = {
  municipalhub: {
    icon: FaLayerGroup,
    label: 'Service workflow preview',
    ribbon: 'Citizen / Admin / Technician',
    bg: 'from-[#f1edff] via-[#f7f4ff] to-[#edf4ff]',
    banner: 'from-[#6d4de3] via-[#7c6ae6] to-[#5a8af2]',
    hoverNote: 'Backend APIs, React integration & role-based workflows',
  },
  fluidintellect: {
    icon: FaFlask,
    label: 'API & architecture preview',
    ribbon: 'Python Flask API',
    bg: 'from-[#edf5ff] via-[#f4f9ff] to-[#f2fbf8]',
    banner: 'from-[#3b82f6] via-[#5a8af2] to-[#34c9a3]',
    hoverNote: 'Flask API development & collaborative application architecture',
  },
  iamwithyou: {
    icon: FaRobot,
    label: 'Product concept preview',
    ribbon: 'AI-powered organiser',
    bg: 'from-[#fff7f2] via-[#fffaf8] to-[#f6f2ff]',
    banner: 'from-[#ff9f8a] via-[#ffb088] to-[#8b7bd8]',
    hoverNote: 'Tasks, goals, scheduling & AI planning under development',
  },
};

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

const moreTheme = {
  lavender: {
    banner: 'from-[#6d4de3] via-[#7c6ae6] to-[#5a8af2]',
    accent: '#6d4de3',
    tagClass: 'tag',
  },
  peach: {
    banner: 'from-[#ff9f8a] via-[#ffb088] to-[#8b7bd8]',
    accent: '#e86a5a',
    tagClass: 'tag-coral',
  },
  blue: {
    banner: 'from-[#3b82f6] via-[#5a8af2] to-[#34c9a3]',
    accent: '#356ae8',
    tagClass: 'tag-blue',
  },
  mint: {
    banner: 'from-[#34c9a3] via-[#5a8af2] to-[#6d4de3]',
    accent: '#1a9e7a',
    tagClass: 'tag-mint',
  },
};

const morePreviewIcon = {
  library: FaBook,
  lookbooks: FaPalette,
  presentations: FaChalkboard,
  uiux: FaLayerGroup,
};

function MoreProjectArt({ preview }) {
  if (preview === 'library') {
    return (
      <div className="h-full flex flex-col justify-between" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-ink">Library</span>
          <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-primary">
            <FaBook size={10} /> Books
          </span>
        </div>
        <div className="flex items-end gap-1.5 h-11">
          {[
            { h: 'h-9', bg: 'bg-[#ded6ff]' },
            { h: 'h-11', bg: 'bg-[#bcd7ff]' },
            { h: 'h-8', bg: 'bg-[#ffd8c9]' },
            { h: 'h-10', bg: 'bg-[#bfeede]' },
            { h: 'h-7', bg: 'bg-[#e5ddff]' },
          ].map((book, i) => (
            <div key={i} className={`w-5 sm:w-6 rounded-md ${book.h} ${book.bg} border border-white/70 shadow-sm`} />
          ))}
        </div>
        <div className="flex justify-between text-[8px] font-semibold text-ink-muted">
          <span>Students</span>
          <span>Lending</span>
          <span>Catalogue</span>
        </div>
      </div>
    );
  }

  if (preview === 'lookbooks') {
    return (
      <div className="h-full grid grid-cols-2 gap-2" aria-hidden="true">
        <div className="rounded-lg bg-[#fff1ec] border border-[#ffe0d6] p-2 flex flex-col justify-between">
          <div className="h-8 rounded-md bg-gradient-to-br from-[#ff9f8a] to-[#ffd0a8]" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-[#f3c8bd]" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#f3c8bd]" />
          </div>
        </div>
        <div className="rounded-lg bg-[#f6f2ff] border border-[#e7e0fb] p-2 flex flex-col justify-between">
          <div className="grid grid-cols-3 gap-1 h-8">
            <div className="rounded bg-[#a58ef0]" />
            <div className="rounded bg-[#87b8f8]" />
            <div className="rounded bg-[#8de0c3]" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-4/5 rounded-full bg-[#d8cff6]" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#d8cff6]" />
          </div>
        </div>
      </div>
    );
  }

  if (preview === 'presentations') {
    return (
      <div className="h-full flex items-center justify-center gap-2" aria-hidden="true">
        {[
          { title: 'Overview', bars: ['w-8', 'w-6', 'w-10'], tone: 'bg-[#dbeafe]' },
          { title: 'Highlights', bars: ['w-10', 'w-7', 'w-9'], tone: 'bg-[#e8e3ff]' },
          { title: 'Summary', bars: ['w-7', 'w-9', 'w-6'], tone: 'bg-[#d8f5ea]' },
        ].map((slide, i) => (
          <div key={slide.title} className={`flex-1 rounded-lg ${slide.tone} border border-white p-2 ${i === 1 ? '-translate-y-1 shadow-sm' : ''}`}>
            <p className="text-[7px] font-extrabold text-ink mb-2 truncate">{slide.title}</p>
            <div className="space-y-1">
              {slide.bars.map((w, j) => (
                <div key={j} className={`h-1.5 rounded-full ${w} bg-white/95`} />
              ))}
            </div>
            <div className="mt-2 h-4 rounded bg-white/70" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="h-full flex items-center justify-center gap-3" aria-hidden="true">
      <div className="w-14 rounded-xl bg-[#f3f0ff] border-2 border-[#d9d0fb] p-1.5 flex flex-col gap-1.5">
        <div className="h-3 rounded bg-[#8b7bd8]" />
        <div className="h-6 rounded bg-white border border-[#e6e0fa]" />
        <div className="h-1.5 w-4/5 rounded-full bg-[#d5ccf8]" />
        <div className="h-1.5 w-3/5 rounded-full bg-[#d5ccf8]" />
        <div className="mt-auto h-3 rounded bg-[#a8e6d3]" />
      </div>
      <div className="flex-1 rounded-xl bg-[#f8f7ff] border border-[#e7e2fa] p-2 space-y-1.5">
        <div className="h-2 w-3/4 rounded-full bg-[#b8a9f5]" />
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <div className="h-7 rounded-md bg-white border border-[#ece8f8]" />
          <div className="h-7 rounded-md bg-[#e9f6ff] border border-[#dcecfb]" />
        </div>
        <div className="h-1.5 w-full rounded-full bg-[#e3def7]" />
        <div className="h-1.5 w-2/3 rounded-full bg-[#e3def7]" />
      </div>
    </div>
  );
}

function MoreProjectPreview({ project }) {
  const theme = moreTheme[project.theme] || moreTheme.lavender;
  const Icon = morePreviewIcon[project.preview] || FaBook;

  return (
    <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${theme.banner}`}>
      <div className="dot-pattern absolute inset-0 opacity-[0.22] pointer-events-none" aria-hidden="true" />
      <div className="absolute -top-12 -right-8 w-44 h-44 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-125 pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-white/15 blur-2xl pointer-events-none" aria-hidden="true" />

      <div className="absolute top-3.5 left-4 z-10">
        <span className={`${theme.tagClass} bg-white/95 border border-white/80 shadow-sm`}>{project.category}</span>
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-6 pt-6 pb-3 pointer-events-none">
        <div className="w-full max-w-[250px] h-[104px] rounded-2xl bg-white/90 border border-white shadow-[0_14px_30px_-14px_rgba(31,35,71,0.35)] backdrop-blur-sm p-3 transition-transform duration-500 group-hover:-translate-y-1">
          <MoreProjectArt preview={project.preview} />
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-2.5 z-10 flex items-end justify-between gap-2 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <p className="text-[11px] font-semibold text-white leading-snug max-w-[82%]">{project.hoverNote}</p>
        <Icon className="text-white/85 flex-shrink-0" size={13} aria-hidden="true" />
      </div>
      <span className="absolute right-4 bottom-2.5 text-[9px] font-bold uppercase tracking-wider text-white/75 group-hover:opacity-0 transition-opacity duration-300">
        Illustrative preview
      </span>
    </div>
  );
}

function MoreProjectCard({ project, index }) {
  const theme = moreTheme[project.theme] || moreTheme.lavender;

  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="card card-lift h-full overflow-hidden group flex flex-col">
        <MoreProjectPreview project={project} />

        <div className="p-5 sm:p-6 flex flex-col flex-1">
          <h3 className="font-display text-lg font-extrabold text-ink leading-snug">{project.title}</h3>
          <p className="text-[13px] text-ink-soft mt-2 leading-relaxed">{project.description}</p>

          <p className="mt-4 text-[12px] text-ink-soft flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: theme.accent }} />
            <span>
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted mr-1.5">My role</span>
              {project.role}
            </span>
          </p>

          <div className="mt-auto pt-4 border-t border-[#efebfa] flex flex-wrap gap-2">
            {project.logos.map((logo) => (
              <span key={logo} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#faf9ff] border border-[#ece8f8] transition-colors duration-300 group-hover:border-[#d7cffc]">
                <TechIcon id={logo} size={14} />
                <span className="text-[11px] font-semibold text-ink-soft">{logoLabel[logo] || logo}</span>
              </span>
            ))}
            {project.stack.filter((s) => !['Java', 'Canva', 'Figma'].includes(s)).map((tech) => (
              <span key={tech} className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#faf9ff] border border-[#ece8f8] text-[11px] font-semibold text-ink-soft">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectPreview({ project, wide }) {
  const meta = previewMeta[project.id] || previewMeta.municipalhub;
  const Icon = meta.icon;

  return (
    <div className={`relative h-full flex flex-col bg-gradient-to-br ${meta.bg}`}>
      <div className={`relative overflow-hidden ${wide ? 'h-44 sm:h-52' : 'h-36 sm:h-40'} flex-shrink-0 bg-gradient-to-br ${meta.banner}`}>
        <div className="dot-pattern absolute inset-0 opacity-[0.22] pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-110 pointer-events-none" aria-hidden="true" />
        <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
          <span className={`tag ${project.accent === 'blue' ? 'tag-blue' : project.accent === 'peach' ? 'tag-coral' : ''}`}>
            {project.category}
          </span>
          {project.status && (
            <span className="tag bg-white/95 text-[#c96a3a] border border-[#fde6d8]">{project.status}</span>
          )}
        </div>
        <div className="absolute inset-x-4 bottom-3 z-10 flex items-end justify-between gap-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <p className="text-[11px] font-semibold text-white leading-snug max-w-[80%]">{meta.hoverNote}</p>
          <span className="text-[9px] font-bold uppercase tracking-wider text-white/80 flex-shrink-0">{meta.ribbon}</span>
        </div>
      </div>

      <div className="relative flex-1 p-5 sm:p-6 overflow-hidden">
        <div className="dot-pattern absolute inset-0 opacity-[0.3] pointer-events-none" aria-hidden="true" />
        <div className="relative h-full flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 border border-white shadow-sm text-[11px] font-bold text-ink-soft">
              <Icon className="text-primary" size={12} />
              {meta.label}
            </span>
            <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-primary/70 hidden sm:inline">{meta.ribbon}</span>
          </div>

          <div className="flex-1 rounded-2xl bg-white/85 border border-white shadow-[0_10px_30px_-16px_rgba(31,35,71,0.25)] backdrop-blur-sm p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#efebfa]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff9f8a]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffd38a]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#86d9b8]" />
              <span className="ml-2 text-[10px] font-semibold text-ink-muted truncate">{project.title.toLowerCase().replace(/[^a-z]/g, '')}.app</span>
            </div>

            {project.id === 'municipalhub' && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {['Citizen', 'Admin', 'Technician'].map((role, i) => (
                    <div key={role} className={`rounded-xl p-3 text-center border ${i === 1 ? 'bg-[#f3f0ff] border-[#ddd5fb]' : 'bg-[#fbfaff] border-[#efebfa]'}`}>
                      <p className="text-[10px] font-bold text-ink">{role}</p>
                      <p className="text-[9px] text-ink-muted mt-1">{['Requests', 'Manage', 'Resolve'][i]}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-[#f8f7ff] border border-[#efebfa] p-3 space-y-2">
                  {['Service request submitted', 'Assigned to technician', 'Status tracked'].map((row, i) => (
                    <div key={row} className="flex items-center gap-2.5">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${i < 2 ? 'bg-[#dcf7ee] text-[#1a9e7a]' : 'bg-[#efeaff] text-primary'}`}>{i < 2 ? '✓' : '•'}</span>
                      <span className="text-[10px] text-ink-soft">{row}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.id === 'fluidintellect' && (
              <div className="space-y-3">
                <div className="rounded-xl bg-[#f5f9ff] border border-[#e3edfb] p-3">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#3b82f6] mb-2">API Endpoint</p>
                  <div className="font-mono text-[10px] text-ink-soft bg-white rounded-lg px-3 py-2 border border-[#edf1f8]">
                    <span className="text-[#1a9e7a] font-bold">POST</span> /api/flask/predict
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-[#fbfaff] border border-[#efebfa] p-3">
                    <p className="text-[9px] font-bold text-ink mb-1">Flask API</p>
                    <p className="text-[9px] text-ink-muted">Routes &amp; logic</p>
                  </div>
                  <div className="rounded-xl bg-[#fbfaff] border border-[#efebfa] p-3">
                    <p className="text-[9px] font-bold text-ink mb-1">Architecture</p>
                    <p className="text-[9px] text-ink-muted">App structure</p>
                  </div>
                </div>
                <p className="text-[9px] text-ink-muted text-center pt-1">Presented at TUT Faculty Dean AI Week / Feed Day</p>
              </div>
            )}

            {project.id === 'iamwithyou' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {['Tasks', 'Goals', 'Calendar', 'Progress'].map((item, i) => (
                    <div key={item} className={`rounded-xl p-3 border ${i === 0 ? 'bg-[#fff6f2] border-[#fde6da]' : 'bg-[#fbfaff] border-[#efebfa]'}`}>
                      <p className="text-[10px] font-bold text-ink">{item}</p>
                      <div className="mt-2 h-1.5 rounded-full bg-[#efeaf8] overflow-hidden">
                        <div className={`h-full rounded-full ${i === 0 ? 'bg-[#ff9f8a] w-[70%]' : i === 1 ? 'bg-[#8b7bd8] w-[55%]' : i === 2 ? 'bg-[#60a5fa] w-[40%]' : 'bg-[#34c9a3] w-[65%]'}`} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#f7f4ff] border border-[#ece7fa] px-3 py-2.5">
                  <FaRobot className="text-primary flex-shrink-0" size={13} />
                  <span className="text-[10px] text-ink-soft">AI-powered planning (in development)</span>
                </div>
              </div>
            )}
          </div>

          <p className="mt-3 text-[10px] font-medium text-ink-muted text-center">
            Conceptual UI preview — not a final product screenshot
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const isWide = index === 0;

  return (
    <Reveal delay={index * 100} className={isWide ? 'md:col-span-2' : ''}>
      <article className="card card-lift h-full overflow-hidden group">
        <div className={`grid ${isWide ? 'lg:grid-cols-[1.05fr_0.95fr]' : 'grid-cols-1'}`}>
          <div className={`relative ${isWide ? 'min-h-[420px]' : 'min-h-[400px]'} overflow-hidden`}>
            <ProjectPreview project={project} wide={isWide} />
          </div>

          <div className="p-6 sm:p-7 flex flex-col">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-2">{project.context}</p>
            <h3 className="font-display text-2xl font-extrabold text-ink leading-tight">{project.title}</h3>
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

            <div className="mt-6 pt-5 border-t border-[#efebfa]">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-3">Built with</p>
              <div className="flex flex-wrap gap-2">
                {project.logos.map((logo) => (
                  <span key={logo} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#faf9ff] border border-[#ece8f8]">
                    <TechIcon id={logo} size={16} />
                    <span className="text-[11px] font-semibold text-ink-soft">{logoLabel[logo] || logo}</span>
                  </span>
                ))}
                {project.stack.filter((s) => !['JavaScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'Sequelize', 'Tailwind CSS', 'Python'].includes(s)).map((tech) => (
                  <span key={tech} className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#faf9ff] border border-[#ece8f8] text-[11px] font-semibold text-ink-soft">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.repo && (
              <div className="mt-5 pt-4 border-t border-[#efebfa] flex flex-wrap items-center gap-3">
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
                {project.repoNote && <span className="text-[11px] text-ink-muted">{project.repoNote}</span>}
              </div>
            )}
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
          <ProjectCard key={project.id} project={project} index={index} />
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
