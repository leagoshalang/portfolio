import { useState, useEffect } from 'react';
import { FaAward, FaCalendarAlt, FaCertificate, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { certifications } from '../data/portfolio.js';
import python101 from '../assets/python-101.png';
import backend from '../assets/Backend-ICEP.jpeg';

const imageMap = {
  python101,
  backend,
};

const accentMap = {
  'ibm-python': { bg: 'bg-[#eff6ff]', color: 'text-[#3b82f6]', border: 'border-[#dbeafe]' },
  'icep-backend': { bg: 'bg-[#f3f0ff]', color: 'text-primary', border: 'border-[#e4ddfb]' },
  'udemy-excel': { bg: 'bg-[#fff7ed]', color: 'text-[#ea7a45]', border: 'border-[#fde7d5]' },
};

const Certifications = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="certifications" className="section-shell bg-lavender relative">
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#bfdbfe]/30 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeading
          index="07"
          eyebrow="Certifications"
          title={<>Learning that goes <span className="gradient-text">beyond the classroom.</span></>}
          subtitle="Certificates that reflect my commitment to growing my skills and exploring new areas."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-7">
          {certifications.map((cert, index) => {
            const img = cert.image ? imageMap[cert.image] : null;
            const accent = accentMap[cert.id] || accentMap['ibm-python'];
            return (
              <Reveal key={cert.id} delay={index * 100}>
                <article className="card card-lift h-full overflow-hidden flex flex-col group">
                  <button
                    type="button"
                    onClick={() => img && setSelected(cert)}
                    className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#f8f6ff] to-[#eef4ff] flex items-center justify-center ${img ? 'cursor-zoom-in' : 'cursor-default'}`}
                    aria-label={img ? `View ${cert.name} certificate` : `${cert.name} certificate`}
                    disabled={!img}
                  >
                    {img ? (
                      <>
                        <img
                          src={img}
                          alt={`${cert.name} certificate`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1f2347]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/95 text-[11px] font-bold text-ink shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                          <FaExternalLinkAlt size={10} className="text-primary" />
                          View certificate
                        </span>
                      </>
                    ) : (
                      <div className="text-center p-8">
                        <div className={`mx-auto w-16 h-16 rounded-2xl ${accent.bg} ${accent.color} flex items-center justify-center mb-4`}>
                          <FaCertificate size={30} />
                        </div>
                        <p className="text-[13px] font-semibold text-ink-soft">Certificate image</p>
                        <p className="text-[12px] text-ink-muted mt-1">To be added</p>
                      </div>
                    )}
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${accent.bg} ${accent.color} border ${accent.border}`}>
                        <FaAward size={10} />
                        {cert.issuer}
                      </span>
                    </div>
                    <h3 className="font-display text-[17px] font-extrabold text-ink leading-snug">{cert.name}</h3>
                    <div className="mt-auto pt-4 flex items-center gap-2 text-[12px] font-medium text-ink-muted">
                      <FaCalendarAlt size={11} className="text-[#a89cd4]" />
                      <span>{cert.date}</span>
                    </div>
                    {cert.note && (
                      <p className="mt-3 text-[11px] text-ink-muted leading-relaxed bg-[#faf9ff] border border-[#efebfa] rounded-lg px-3 py-2">
                        {cert.note}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selected && selected.image && imageMap[selected.image] && (
        <div
          className="fixed inset-0 z-[80] bg-[#1f2347]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} certificate`}
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
        >
          <div className="relative w-full max-w-5xl max-h-full">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="text-white">
                <p className="font-display font-bold text-lg leading-snug">{selected.name}</p>
                <p className="text-sm text-white/75">{selected.issuer} · {selected.date}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors flex-shrink-0"
                aria-label="Close certificate"
              >
                <FaTimes size={18} />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-white shadow-2xl">
              <img
                src={imageMap[selected.image]}
                alt={`${selected.name} certificate`}
                className="w-full max-h-[75vh] object-contain bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
