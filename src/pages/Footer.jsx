import { FaEnvelope, FaGithub, FaHeart, FaLinkedinIn, FaArrowUp } from 'react-icons/fa';
import { profile, navItems } from '../data/portfolio.js';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-[#f7f4ff] to-[#efeaff] border-t border-[#e6e0f5] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#ddd6fe]/40 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="shell relative py-14">
        <div className="grid md:grid-cols-[1.1fr_0.7fr_0.7fr] gap-10 items-start">
          <div>
            <a href="#home" className="inline-flex items-center gap-3 mb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6d4de3] to-[#5a8af2] text-white font-display text-sm font-extrabold shadow-[0_8px_20px_-8px_rgba(109,77,227,0.7)]">
                SL
              </span>
              <span className="font-display text-lg font-extrabold text-ink">
                Shalang <span className="text-primary">Leago</span>
              </span>
            </a>
            <p className="body-text text-[14px] max-w-sm leading-relaxed">
              Computer Science graduate passionate about building useful technology, solving real problems, and
              growing across software, data, and business.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#e6e0f8] text-ink-soft hover:text-primary hover:border-[#cfc3f8] hover:-translate-y-1 transition-all"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#e6e0f8] text-ink-soft hover:text-[#0A66C2] hover:border-[#b9d7f5] hover:-translate-y-1 transition-all"
              >
                <FaLinkedinIn size={17} />
              </a>
              <a
                href={profile.contact.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email me"
                title="Send me an email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#e6e0f8] text-ink-soft hover:text-primary hover:border-[#cfc3f8] hover:-translate-y-1 transition-all"
              >
                <FaEnvelope size={16} />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold text-ink mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-[14px] text-ink-soft hover:text-primary transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold text-ink mb-4">Get in touch</p>
            <ul className="space-y-3 text-[14px] text-ink-soft">
              <li>
                <a href={`mailto:${profile.contact.email}`} className="hover:text-primary transition-colors break-words">
                  {profile.contact.email}
                </a>
              </li>
              <li>
                <a href={profile.contact.phoneHref} className="hover:text-primary transition-colors">
                  {profile.contact.phone}
                </a>
              </li>
              <li className="pt-2">
                <a href="#home" className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">
                  <FaArrowUp size={12} />
                  Back to top
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#ddd6eb] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-ink-muted">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-[13px] text-ink-muted inline-flex items-center gap-1.5">
            Built with <FaHeart className="text-[#f28b8b]" size={12} /> using React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
