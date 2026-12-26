import { FaBriefcase, FaCalendarAlt, FaCheckCircle, FaExternalLinkAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { TechIcon } from '../components/TechLogo.jsx';
import IcepExperienceDetails from '../components/IcepExperienceDetails.jsx';
import { experience, visuals } from '../data/portfolio.js';

const rolePhotos = {
  webmax: {
    src: visuals.ervosmartPreview,
    alt: 'Screenshot of the ErvoSmart Landscaping WordPress website',
    caption: 'Project: ErvoSmart Landscaping',
  },
};

const Experience = () => (
  <section id="experience" className="section-shell bg-lavender relative">
    <div className="absolute top-16 left-0 w-72 h-72 bg-[#ddd6fe]/40 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
    <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#bfdbfe]/35 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

    <div className="shell relative">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title={<>Where I&apos;ve <span className="gradient-text">learned by doing.</span></>}
        subtitle="Hands-on roles that shaped how I solve problems, support people, and build software."
      />

      <div className="relative pl-6 sm:pl-10">
        <div className="timeline-line" aria-hidden="true" />

        <div className="space-y-8">
          {experience.map((role, index) => {
            const photo = rolePhotos[role.id];
            const PhotoTag = photo && role.liveSite ? 'a' : 'div';
            const photoProps = photo && role.liveSite
              ? {
                  href: role.liveSite,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  'aria-label': 'View ErvoSmart Landscaping live website',
                  title: 'View ErvoSmart Landscaping live website',
                }
              : {};
            return (
              <Reveal key={role.id} delay={index * 120} className="relative">
                <span className={`timeline-dot ${role.status === 'Current' ? 'active' : ''}`} aria-hidden="true" />

                <article
                  id={role.id}
                  className={`card card-lift ml-4 sm:ml-8 p-6 sm:p-8 ${
                    role.accent === 'wordpress' ? 'card-webmax' : role.expandable ? 'card-icep' : ''
                  }`}
                >
                  <div className={`grid ${photo ? 'lg:grid-cols-[1fr_210px]' : 'lg:grid-cols-1'} gap-6 items-center mb-6`}>
                    <div className="flex items-start gap-4">
                      <div
                        className={`icon-box icon-box-lg flex-shrink-0 transition-transform duration-300 hover:scale-105 ${
                          role.status === 'Current'
                            ? 'bg-gradient-to-br from-[#6d4de3] to-[#7aa7f5] text-white shadow-[0_10px_24px_-10px_rgba(109,77,227,0.6)]'
                            : role.accent === 'wordpress'
                            ? 'bg-gradient-to-br from-[#21759b] to-[#34c9a3] text-white shadow-[0_10px_24px_-10px_rgba(33,117,155,0.6)]'
                            : 'bg-[#f0ecff] text-primary'
                        }`}
                      >
                        {role.logo ? <TechIcon id={role.logo} size={26} color="#ffffff" className="anim-float-slow" /> : <FaBriefcase size={20} />}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span
                            className={`tag ${
                              role.status === 'Current' ? '' : role.accent === 'wordpress' ? 'tag-mint' : 'tag-blue'
                            }`}
                          >
                            {role.status === 'Current' && (
                              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            )}
                            {role.status}
                          </span>
                          {role.logo && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eaf6fa] border border-[#d3e9f1] text-[11px] font-bold text-[#21759b]">
                              <TechIcon id={role.logo} size={12} />
                              WordPress
                            </span>
                          )}
                          <span className="text-[12px] font-semibold text-ink-muted">{role.context}</span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink leading-snug">
                          {role.role}
                        </h3>
                        <p className="text-[15px] font-semibold text-primary mt-1">{role.organisation}</p>
                      </div>
                    </div>

                    {photo && (
                      <PhotoTag {...photoProps} className="hidden lg:block relative rounded-2xl overflow-hidden h-28 border border-[#ebe7f8] shadow-sm group/photo">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/photo:scale-105"
                          loading="lazy"
                        />
                        {photo.caption ? (
                          <>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1f2347]/80 via-transparent to-transparent" />
                            <p className="absolute inset-x-3 bottom-2 text-[10px] font-bold text-white">{photo.caption}</p>
                          </>
                        ) : null}
                        {role.logo && (
                          <span className="absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/95 shadow-sm">
                            <TechIcon id={role.logo} size={14} />
                          </span>
                        )}
                      </PhotoTag>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f7f5ff] border border-[#ebe7f8] text-[12px] font-semibold text-ink-soft">
                      <FaCalendarAlt className="text-primary" size={12} />
                      {role.period}
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f7f5ff] border border-[#ebe7f8] text-[12px] font-semibold text-ink-soft">
                      <FaMapMarkerAlt className="text-[#e86a5a]" size={12} />
                      {role.location}
                    </span>
                    {role.duration && (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#eef9f6] border border-[#d7efe7] text-[12px] font-semibold text-[#1a9e7a]">
                        {role.duration}
                      </span>
                    )}
                  </div>

                  {role.description && (
                    <p className={`body-text text-[14px] mb-6 leading-relaxed ${role.accent === 'wordpress' ? 'max-w-3xl' : ''}`}>
                      {role.description}
                    </p>
                  )}

                  {role.expandable ? (
                    <IcepExperienceDetails role={role} />
                  ) : (
                    <>
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {role.groups.map((group) => (
                          <div key={group.title} className="bg-[#fbfaff] border border-[#efebfa] rounded-2xl p-5">
                            <h4 className="font-display text-[14px] font-bold text-ink mb-3">{group.title}</h4>
                            <ul className="space-y-2.5">
                              {group.points.map((point) => (
                                <li key={point} className="flex gap-3 text-[13.5px] text-ink-soft leading-relaxed">
                                  <FaCheckCircle className="text-[#7c6ae6] mt-0.5 flex-shrink-0" size={14} />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {role.note && (
                        <div
                          className={`mb-6 px-5 py-4 rounded-2xl ${
                            role.accent === 'wordpress'
                              ? 'bg-[#eff9f6] border border-[#d5efe6] text-[#2f6a5f]'
                              : 'bg-[#fff8f1] border border-[#fde9d8] text-[#7a5a43]'
                          }`}
                        >
                          <p className="text-[13.5px] leading-relaxed">
                            <span className={`font-bold ${role.accent === 'wordpress' ? 'text-[#21759b]' : 'text-[#c96a3a]'}`}>
                              Note:{' '}
                            </span>
                            {role.note}
                          </p>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mr-1">Exposure:</span>
                        {role.exposure.map((item) => (
                          <span key={item} className="pill !text-[12px] !py-1.5">{item}</span>
                        ))}
                      </div>

                      {role.tech && (
                        <div className="mt-4 pt-4 border-t border-[#efebfa] flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted mr-1">Stack:</span>
                          {role.tech.map((item) => (
                            <span key={item} className="inline-flex px-2.5 py-1 rounded-md bg-white border border-[#ece8f8] text-[11px] font-semibold text-ink-muted">
                              {item}
                            </span>
                          ))}
                        </div>
                      )}

                      {role.liveSite && (
                        <div className="mt-5 pt-4 border-t border-[#efebfa] flex flex-wrap items-center gap-3">
                          <a
                            href={role.liveSite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline !py-2 !px-4 !text-[12px]"
                            aria-label="View ErvoSmart Landscaping live website"
                            title="View ErvoSmart Landscaping live website"
                          >
                            <FaExternalLinkAlt size={12} />
                            View Live Site
                          </a>
                          <span className="text-[11px] text-ink-muted">ervosmart.co.za</span>
                        </div>
                      )}
                    </>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
