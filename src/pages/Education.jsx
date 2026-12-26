import { FaAward, FaBookOpen, FaCalendarAlt, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { education } from '../data/portfolio.js';

const Education = () => (
  <section id="education" className="section-shell bg-sky relative">
    <div className="absolute top-0 left-[10%] w-64 h-64 bg-[#c7ddff]/40 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
    <div className="absolute bottom-0 right-[10%] w-72 h-72 bg-[#ddd6fe]/35 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

    <div className="shell relative">
      <SectionHeading
        index="03"
        eyebrow="Education"
        title={<>Building a strong <span className="gradient-text">academic foundation.</span></>}
        subtitle="Software development, software engineering, data science and analysis at Tshwane University of Technology."
        align="center"
      />

      <div className="grid md:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 120}>
            <article
              className={`card card-lift h-full p-5 sm:p-6 relative overflow-hidden ${
                item.current ? 'border-[#cfc3f8] shadow-[0_16px_40px_-18px_rgba(109,77,227,0.28)]' : ''
              }`}
            >
              <div
                className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none ${
                  item.current ? 'bg-[#ddd6fe]/60' : 'bg-[#dbeafe]/60'
                }`}
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`icon-box ${
                      item.current
                        ? 'bg-gradient-to-br from-[#6d4de3] to-[#7aa7f5] text-white shadow-[0_10px_24px_-10px_rgba(109,77,227,0.6)]'
                        : 'bg-[#ebf3ff] text-[#3b82f6]'
                    }`}
                  >
                    <FaGraduationCap size={18} />
                  </div>
                  <span className={`tag px-2.5 py-1 text-[10px] ${item.current ? '' : 'tag-blue'}`}>
                    {item.current ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    ) : (
                      <FaAward size={10} />
                    )}
                    {item.status}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-extrabold text-ink leading-snug">
                  {item.qualification}
                </h3>
                <p className="mt-1.5 text-[13px] sm:text-[14px] font-semibold text-primary">{item.institution}</p>

                <div className="mt-3.5 space-y-2">
                  <p className="flex items-center gap-2 text-[12px] sm:text-[13px] text-ink-soft">
                    <FaCalendarAlt className="text-[#8b7bd8] flex-shrink-0" size={12} />
                    <span>{item.period}</span>
                  </p>
                  {item.campus && (
                    <p className="flex items-center gap-2 text-[12px] sm:text-[13px] text-ink-soft">
                      <FaMapMarkerAlt className="text-[#e86a5a] flex-shrink-0" size={12} />
                      <span>{item.campus}</span>
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted mb-2 flex items-center gap-1.5">
                    <FaBookOpen className="text-[#3b82f6]" size={11} />
                    Main areas of focus
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.focus.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-lg bg-[#faf9ff] border border-[#ece8f8] text-[11px] font-semibold text-ink-soft"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[12px] sm:text-[13px] text-ink-soft leading-relaxed">{item.summary}</p>
                </div>

                {item.completion && (
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f7f4ff] border border-[#e9e2fb] text-[12px] font-semibold text-primary">
                    <span className="w-2 h-2 rounded-full bg-[#7c5cfc]" />
                    {item.completion}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={180}>
        <div className="max-w-4xl mx-auto mt-6 relative rounded-2xl overflow-hidden h-36 sm:h-40 border border-white bg-gradient-to-r from-[#5a8af2] via-[#6d4de3] to-[#a78bfa] shadow-[0_16px_40px_-22px_rgba(31,35,71,0.3)]">
          <div className="dot-pattern absolute inset-0 opacity-[0.16] pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-12 right-6 w-40 h-40 rounded-full bg-white/15 blur-2xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">Continuous learning</p>
            <p className="font-display text-base sm:text-xl font-extrabold mt-1 leading-snug">
              Theory in the classroom, practice in real projects.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Education;
