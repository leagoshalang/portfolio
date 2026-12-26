import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/portfolio.js';

const contactCards = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: profile.contact.email,
    href: profile.contact.gmailCompose,
    ariaLabel: 'Email me',
    title: 'Send me an email',
    external: true,
    color: '#6d4de3',
    bg: '#f0ecff',
  },
  {
    icon: FaPhoneAlt,
    label: 'Phone',
    value: profile.contact.phone,
    href: profile.contact.phoneHref,
    color: '#1a9e7a',
    bg: '#ecfaf6',
  },
  {
    icon: FaLinkedinIn,
    label: 'LinkedIn',
    href: profile.contact.linkedin,
    ariaLabel: 'LinkedIn profile',
    title: 'Visit my LinkedIn profile',
    color: '#0A66C2',
    bg: '#ebf3ff',
    external: true,
    hideValue: true,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    href: profile.contact.github,
    ariaLabel: 'GitHub profile',
    title: 'Visit my GitHub profile',
    color: '#24292F',
    bg: '#f5f5f7',
    external: true,
    hideValue: true,
  },
];

const Contacts = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Hi Shalang,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section id="contact" className="section-shell bg-white relative">
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#f5f2ff] to-transparent pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 right-[5%] w-72 h-72 bg-[#fde8df]/50 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="shell relative">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title={<>Let&apos;s build something <span className="gradient-text">great together.</span></>}
          subtitle="I’m open to graduate roles, junior opportunities, and meaningful collaborations. I’d love to hear from you."
        />

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-start">
          <Reveal>
            <div className="space-y-5">
              <div className="relative card p-7 sm:p-8 text-white border-none overflow-hidden shadow-[0_20px_50px_-20px_rgba(109,77,227,0.55)] bg-gradient-to-br from-[#6d4de3] to-[#5a8af2]">
                <div className="dot-pattern absolute inset-0 opacity-[0.15] pointer-events-none" aria-hidden="true" />
                <div className="relative">
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/80 mb-3">Get in touch</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-snug">
                    Have an opportunity or idea? Let&apos;s talk.
                  </h3>
                  <p className="mt-4 text-[15px] text-white/90 leading-relaxed max-w-md">
                    Whether it&apos;s a role, a project, or just a conversation about technology — my inbox is open.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={profile.contact.gmailCompose}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Email me"
                      title="Send me an email"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-display font-bold text-sm hover:-translate-y-0.5 transition-transform shadow-md"
                    >
                      <FaEnvelope size={14} />
                      Email me
                    </a>
                    <a
                      href={profile.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 text-white font-display font-bold text-sm border border-white/25 hover:bg-white/20 transition-colors"
                    >
                      <FaLinkedinIn size={14} />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {contactCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={item.ariaLabel}
                      title={item.title}
                      className="card card-lift p-5 min-h-[105px] flex items-start gap-4 group"
                    >
                      <div className="icon-box flex-shrink-0" style={{ backgroundColor: item.bg, color: item.color }}>
                        <Icon size={18} />
                      </div>
                      <div className={item.hideValue ? 'min-w-0 self-center' : 'min-w-0'}>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">{item.label}</p>
                        {!item.hideValue && (
                          <p className="text-[14px] font-semibold text-ink mt-1 break-words group-hover:text-primary transition-colors">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card p-6 sm:p-8">
              <div className="mb-6">
                <p className="font-display text-xl font-extrabold text-ink">Send a message</p>
                <p className="text-[14px] text-ink-muted mt-1">This will open your email app with your message ready to send.</p>
              </div>

              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="field-label">Your name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={onChange}
                      className="field-input"
                      placeholder="Jane Smith"
                      autoComplete="name"
                    />
                  </label>
                  <label className="block">
                    <span className="field-label">Your email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={onChange}
                      className="field-input"
                      placeholder="jane@example.com"
                      autoComplete="email"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="field-label">Message</span>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={onChange}
                    rows={6}
                    className="field-input resize-y min-h-[140px]"
                    placeholder="Hi Shalang, I’d like to talk about..."
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="btn btn-primary">
                    <FaPaperPlane size={14} />
                    Send Message
                  </button>
                  {status === 'sent' && (
                    <p className="text-[13px] font-medium text-[#1a9e7a]" role="status">
                      Your email app should open shortly.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
