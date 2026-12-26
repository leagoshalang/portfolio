import { FaChartBar, FaCode, FaCogs, FaDatabase, FaLaptopCode, FaServer } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { TechBadge } from '../components/TechLogo.jsx';
import { skills } from '../data/portfolio.js';

const iconMap = {
  code: { Icon: FaCode, color: '#6d4de3', bg: '#f0ecff' },
  frontend: { Icon: FaLaptopCode, color: '#3b82f6', bg: '#ebf3ff' },
  backend: { Icon: FaServer, color: '#7c5cfc', bg: '#f3f0ff' },
  database: { Icon: FaDatabase, color: '#0ea5a3', bg: '#ecfbf9' },
  tools: { Icon: FaCogs, color: '#e86a5a', bg: '#fff1ef' },
  data: { Icon: FaChartBar, color: '#f59a6a', bg: '#fff7ed' },
};

const Skills = () => (
  <section id="skills" className="section-shell bg-warm relative">
    <div className="absolute top-10 right-[8%] w-64 h-64 bg-[#fde8df]/60 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
    <div className="absolute bottom-10 left-[5%] w-72 h-72 bg-[#ddd6fe]/35 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

    <div className="shell relative">
      <SectionHeading
        index="05"
        eyebrow="Skills & Tools"
        title={<>My <span className="gradient-text">technology toolkit.</span></>}
        subtitle="The languages, frameworks, tools and practices I use to build, support and analyse solutions."
        align="center"
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {skills.map((group, index) => {
          const conf = iconMap[group.icon] || iconMap.code;
          const { Icon } = conf;
          return (
            <Reveal key={group.title} delay={index * 80}>
              <article className="card card-lift h-full p-6 sm:p-7">
                <div className="flex items-center gap-4 mb-6">
                  <div className="icon-box icon-box-lg" style={{ backgroundColor: conf.bg, color: conf.color }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-display text-[18px] font-extrabold text-ink leading-snug">{group.title}</h3>
                    <p className="text-[12px] text-ink-muted mt-0.5">{group.items.length} skills</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item) =>
                    item.logo ? (
                      <TechBadge key={item.name} id={item.logo} size={20} className="!py-2 !px-3 hover:-translate-y-0.5 transition-transform" />
                    ) : (
                      <span
                        key={item.name}
                        className="inline-flex items-center px-3.5 py-2.5 rounded-xl border border-[#ece8f8] bg-[#fbfaff] text-[13px] font-semibold text-ink-soft hover:border-[#d7cffc] hover:bg-[#f7f4ff] hover:-translate-y-0.5 transition-all duration-200"
                      >
                        {item.name}
                      </span>
                    )
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={120}>
        <div className="mt-10 card overflow-hidden grid md:grid-cols-[1fr_1fr] items-stretch">
          <div className="p-7 sm:p-9 flex flex-col justify-center bg-gradient-to-br from-[#f7f4ff] to-[#eef5ff]">
            <p className="eyebrow mb-3">From code to insight</p>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink leading-snug">
              Building systems, and understanding the data behind them.
            </h3>
            <p className="body-text text-[14px] mt-3 leading-relaxed">
              Alongside development, I work with Excel, Power Query, DAX and business process analysis to turn
              information into clearer decisions and better workflows.
            </p>
          </div>
          <div className="relative min-h-[210px] md:min-h-full overflow-hidden bg-gradient-to-br from-[#e8f2ff] via-[#f0ecff] to-[#eafaf5]">
            <div className="dot-pattern absolute inset-0 opacity-[0.35] pointer-events-none" aria-hidden="true" />
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#93c5fd]/40 blur-2xl pointer-events-none" aria-hidden="true" />
          </div>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <p className="mt-10 text-center text-[13px] text-ink-muted">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#ebe7f8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34c9a3]" />
            Skills reflect real coursework, projects, and hands-on experience — no inflated ratings.
          </span>
        </p>
      </Reveal>
    </div>
  </section>
);

export default Skills;
