import { useState } from 'react';
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaCodeBranch,
  FaCogs,
  FaEnvelope,
  FaGithub,
  FaLayerGroup,
  FaPlug,
  FaUsers,
} from 'react-icons/fa';
import { TechBadge } from './TechLogo.jsx';

function DetailHeading({ icon, title, subtitle, tone = '#6d4de3', bg = '#f0ecff' }) {
  const HeadingIcon = icon;
  return (
    <div className="flex items-start gap-3 mb-5">
      <div
        className="icon-box flex-shrink-0"
        style={{ backgroundColor: bg, color: tone }}
        aria-hidden="true"
      >
        <HeadingIcon size={18} />
      </div>
      <div>
        <h4 className="font-display text-[16px] sm:text-[17px] font-extrabold text-ink leading-snug">{title}</h4>
        {subtitle && <p className="text-[12px] font-medium text-ink-muted mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

function PointList({ items, color = '#7c6ae6' }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[13px] text-ink-soft leading-relaxed">
          <FaCheckCircle className="mt-0.5 flex-shrink-0" size={13} style={{ color }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const practiceIcons = [FaUsers, FaLayerGroup, FaCodeBranch, FaCogs, FaPlug, FaCheckCircle, FaLayerGroup, FaArrowRight];

export default function IcepExperienceDetails({ role }) {
  const [expanded, setExpanded] = useState(false);
  const { about, backend, frontend, integration, stack, practices } = role.detail;
  const textIconMap = { api: FaPlug, mail: FaEnvelope };

  return (
    <div className="mt-2">
      <p className="body-text text-[14px] leading-relaxed max-w-3xl">{role.summary}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mr-1">Core stack</span>
        {role.coreTech.map((id) => (
          <TechBadge key={id} id={id} size={16} showLabel className="!py-1.5 !px-2.5 !rounded-lg shadow-sm" />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls="icep-full-details"
          className="btn btn-primary !py-2.5 !text-[13px] group/expand"
        >
          {expanded ? 'Show less detail' : 'Explore full internship details'}
          <FaChevronDown
            size={13}
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : 'group-hover/expand:translate-y-0.5'}`}
          />
        </button>
        {!expanded && (
          <span className="text-[12px] font-medium text-ink-muted">
            APIs · React screens · Frontend/backend integration · Tools &amp; practices
          </span>
        )}
        {role.repo && (
          <a
            href={role.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline !py-2.5 !text-[13px]"
            aria-label="View MunicipalHub code on GitHub"
            title="View MunicipalHub code on GitHub"
          >
            <FaGithub size={15} />
            View Code
          </a>
        )}
      </div>

      <div id="icep-full-details" className={`expand-panel ${expanded ? 'is-open' : ''}`} aria-hidden={!expanded} inert={!expanded}>
        <div className="expand-panel-inner">
          <div className="mt-7 pt-7 border-t border-[#e7e4f3] space-y-9">
            <section className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#f5f2ff] via-[#eef6ff] to-[#f2fbf8] border border-[#e4dff7]">
              <DetailHeading icon={FaLayerGroup} title={about.title} tone="#6d4de3" bg="#ebe6ff" />
              <p className="text-[13.5px] text-ink-soft leading-relaxed">{about.description}</p>
              <p className="mt-3 text-[11.5px] font-semibold text-ink-muted italic">{about.note}</p>

              <div className="grid sm:grid-cols-3 gap-3 mt-5">
                {about.roles.map((item, i) => (
                  <div
                    key={item.name}
                    className="card card-lift !rounded-xl p-4 bg-white/90"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`w-2 h-2 rounded-full ${['bg-primary', 'bg-blue', 'bg-mint'][i]}`} />
                      <p className="font-display text-[13.5px] font-extrabold text-ink">{item.name}</p>
                    </div>
                    <p className="text-[12px] text-ink-soft leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-3">
                  Service request workflow statuses
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {about.statuses.map((status, i) => (
                    <span key={status} className="inline-flex items-center gap-2">
                      <span className="pill !text-[11.5px] !py-1.5 bg-white/95 border-[#ddd6f6] hover:-translate-y-0.5">
                        {status}
                      </span>
                      {i < about.statuses.length - 1 && (
                        <FaArrowRight size={10} className="text-[#b5a2ee]" aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <DetailHeading
                icon={FaCogs}
                title={backend.title}
                subtitle={backend.subtitle}
                tone="#3b82f6"
                bg="#e8f2ff"
              />
              <p className="text-[13.5px] text-ink-soft leading-relaxed mb-5">{backend.intro}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {backend.apiGroups.map((group) => (
                  <div key={group.title} className="card card-lift !rounded-2xl p-5 bg-[#fbfaff]">
                    <p className="font-display text-[13.5px] font-extrabold text-ink mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue" />
                      {group.title}
                    </p>
                    <PointList items={group.items} color="#3b82f6" />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-[#f5f9ff] border border-[#ddeafb] p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#356ae8] mb-3">
                  Backend development practices
                </p>
                <PointList items={backend.practices} color="#3b82f6" />
              </div>
            </section>

            <section>
              <DetailHeading
                icon={FaCodeBranch}
                title={frontend.title}
                subtitle={frontend.subtitle}
                tone="#6d4de3"
                bg="#f0ecff"
              />
              <p className="text-[13.5px] text-ink-soft leading-relaxed mb-5">{frontend.intro}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {frontend.areas.map((area) => (
                  <div key={area.title} className="card card-lift !rounded-2xl p-5 bg-[#fbfaff]">
                    <p className="font-display text-[13.5px] font-extrabold text-ink mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {area.title}
                    </p>
                    <PointList items={area.items} />
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl p-5 sm:p-6 bg-[#f2fbf8] border border-[#d5efe6]">
              <DetailHeading
                icon={FaPlug}
                title={integration.title}
                subtitle={integration.subtitle}
                tone="#1a9e7a"
                bg="#dcf7ee"
              />
              <p className="text-[13.5px] text-ink-soft leading-relaxed mb-5">{integration.intro}</p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5">
                {['React frontend', 'REST APIs · Node.js / Express.js', 'MySQL via Sequelize'].map((step, i) => (
                  <span key={step} className="inline-flex items-center gap-2 sm:gap-3">
                    <span className="inline-flex px-3.5 py-2 rounded-xl bg-white border border-[#d9ece4] shadow-sm text-[12px] font-bold text-ink-soft">
                      {step}
                    </span>
                    {i < 2 && <FaArrowRight size={12} className="text-[#34c9a3]" aria-hidden="true" />}
                  </span>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-x-6 gap-y-2.5">
                <PointList items={integration.points} color="#1a9e7a" />
              </div>
            </section>

            <section>
              <DetailHeading
                icon={FaCogs}
                title="Technologies & development tools"
                subtitle="Genuine logos for tools with official marks"
                tone="#e86a5a"
                bg="#fff1ef"
              />
              <div className="flex flex-wrap gap-2.5">
                {stack.logoIds.map((id) => (
                  <TechBadge key={id} id={id} size={18} className="hover:-translate-y-0.5 transition-transform" />
                ))}
                {stack.textItems.map((item) => {
                  const Icon = textIconMap[item.icon] || FaPlug;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#ece8f8] px-3 py-2 bg-[#fbfaff] text-[13px] font-semibold text-[#3a3f66] hover:-translate-y-0.5 transition-transform"
                    >
                      <Icon size={17} style={{ color: '#6d4de3' }} aria-hidden="true" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </section>

            <section>
              <DetailHeading
                icon={FaUsers}
                title="Software development practices"
                subtitle="Working as part of a collaborative internship team"
                tone="#e86a5a"
                bg="#fff4ec"
              />
              <div className="flex flex-wrap gap-2.5">
                {practices.map((item, i) => {
                  const Icon = practiceIcons[i] || FaCheckCircle;
                  return (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#ece8f8] bg-[#fbfaff] text-[12.5px] font-semibold text-ink-soft hover:border-[#d7cffc] hover:bg-[#f7f4ff] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Icon size={13} className="text-primary" aria-hidden="true" />
                      {item}
                    </span>
                  );
                })}
              </div>
            </section>

            {role.note && (
              <div className="px-5 py-4 rounded-2xl bg-[#fff8f1] border border-[#fde9d8]">
                <p className="text-[13.5px] text-[#7a5a43] leading-relaxed">
                  <span className="font-bold text-[#c96a3a]">Progression: </span>
                  {role.note}
                </p>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="btn btn-outline !py-2 !text-[12.5px]"
              >
                Collapse details
                <FaChevronDown size={12} className="rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
