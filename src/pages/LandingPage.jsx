import { useEffect, useState } from 'react';
import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { profile, marqueeLogos } from '../data/portfolio.js';
import { useReducedMotion, useScrolled } from '../hooks/useMotion.js';
import Reveal from '../components/Reveal.jsx';
import CountUp from '../components/CountUp.jsx';
import { TechBadge, TechIcon } from '../components/TechLogo.jsx';
import About from './About.jsx';
import Experience from './Experience.jsx';
import Education from './Education.jsx';
import Skills from './Skills.jsx';
import Projects from './Projects.jsx';
import Certifications from './Certifications.jsx';
import Contacts from './Contacts.jsx';
import Leago from '../assets/Leago.jpeg';

const locationParts = profile.location.split(', ');

function TypingInterests() {
  const reducedMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(reducedMotion ? profile.interests[0] : '');
  const [index, setIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const current = profile.interests[index];
    let timer;

    if (typing) {
      if (displayed.length < current.length) {
        timer = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
      } else {
        timer = setTimeout(() => setTyping(false), 1700);
      }
    } else if (displayed.length > 0) {
      timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else {
      timer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % profile.interests.length);
        setTyping(true);
      }, 180);
    }

    return () => clearTimeout(timer);
  }, [displayed, typing, index, reducedMotion]);

  return (
    <span className="inline-flex items-center min-h-[1.6em]">
      <span className="text-primary font-semibold">{displayed}</span>
      {!reducedMotion && (
        <span className="ml-0.5 inline-block w-[2px] h-[1.1em] bg-primary/70 rounded-full animate-pulse align-middle" aria-hidden="true" />
      )}
    </span>
  );
}

const floatingIcons = [
  { id: 'react', className: 'top-[10%] -left-2 sm:-left-8 anim-float' },
  { id: 'python', className: 'top-[18%] -right-2 sm:-right-6 anim-float-slow delay-1' },
  { id: 'nodejs', className: 'bottom-[24%] -left-4 sm:-left-10 anim-float-slow delay-2' },
  { id: 'mysql', className: 'bottom-[10%] -right-1 sm:-right-4 anim-float delay-3' },
];

const stats = [
  { end: 2, suffix: '', label: 'Internship roles' },
  { end: 6, suffix: '+', label: 'Career interests' },
  { end: 15, suffix: '+', label: 'Technologies' },
];

const Hero = () => (
  <section id="home" aria-label="Introduction" className="bg-hero relative pt-[76px]">
    <div className="blob anim-blob w-[420px] h-[420px] bg-[#ddd6fe]/50 top-24 -right-24" aria-hidden="true" />
    <div className="blob anim-blob delay-2 w-[320px] h-[320px] bg-[#bfdbfe]/50 bottom-20 -left-16" aria-hidden="true" />
    <div className="blob anim-pulse-soft w-[220px] h-[220px] bg-[#ffd9cc]/50 top-[45%] left-[45%]" aria-hidden="true" />
    <div className="absolute top-28 left-[8%] w-4 h-4 rounded-full bg-[#c4b5fd] anim-float hidden md:block" aria-hidden="true" />
    <div className="absolute top-40 right-[12%] w-3 h-3 rounded-full bg-[#93c5fd] anim-float-slow delay-1 hidden md:block" aria-hidden="true" />
    <div className="absolute bottom-40 left-[48%] w-5 h-5 rounded-[6px] rotate-12 bg-[#fecaca] anim-float-spin delay-2 hidden md:block" aria-hidden="true" />
    <div className="dot-pattern absolute bottom-0 right-0 w-56 h-56 opacity-30 pointer-events-none" aria-hidden="true" />

    <div className="shell relative">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-8 items-center min-h-[calc(100svh-76px)] py-12 lg:py-10">
        <div className="relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 border border-[#e6e0f8] shadow-[0_4px_14px_-8px_rgba(31,35,71,0.15)] mb-7">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#34c9a3] opacity-60 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34c9a3]" />
              </span>
              <span className="text-[12px] font-semibold text-ink-soft">
                Open to graduate &amp; entry-level opportunities
              </span>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <p className="eyebrow mb-4">Hello, I&apos;m</p>
            <h1 className="heading-xl">
              {profile.firstName}{' '}
              <span className="gradient-text">{profile.lastName}</span>
              <span className="text-[#ff9f8a]">.</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-5 font-display text-xl sm:text-2xl font-bold text-ink-soft">
              {profile.title}
            </p>
            <p className="mt-3 text-base sm:text-lg text-ink-soft max-w-xl leading-relaxed">
              <span className="text-ink-muted">Interested in </span>
              <TypingInterests />
            </p>
          </Reveal>

          <Reveal delay={210}>
            <p className="mt-6 body-text max-w-xl text-[1rem] sm:text-[1.05rem]">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#projects" className="btn btn-primary">
                Explore My Work
                <FaArrowRight size={14} />
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
                <FaEnvelope size={14} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-3">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#e6e0f8] text-ink-soft hover:text-primary hover:border-[#cfc3f8] hover:-translate-y-1 shadow-sm transition-all duration-200"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#e6e0f8] text-ink-soft hover:text-[#0A66C2] hover:border-[#b9d7f5] hover:-translate-y-1 shadow-sm transition-all duration-200"
                >
                  <FaLinkedinIn size={19} />
                </a>
                <a
                  href={profile.contact.gmailCompose}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email me"
                  title="Send me an email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#e6e0f8] text-ink-soft hover:text-primary hover:border-[#cfc3f8] hover:-translate-y-1 shadow-sm transition-all duration-200"
                >
                  <FaEnvelope size={18} />
                </a>
              </div>
              <span className="hidden sm:block w-px h-8 bg-[#ddd6ee]" aria-hidden="true" />
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <FaMapMarkerAlt className="text-[#c4b5fd]" size={14} />
                <span>Tshwane University of Technology</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[440px] mx-auto">
            <div className="absolute -top-6 -right-4 sm:-right-8 w-28 h-28 rounded-full border-[3px] border-[#ddd6fe] anim-float-slow" aria-hidden="true" />
            <div className="absolute -bottom-4 -left-4 sm:-left-8 w-20 h-20 rounded-2xl bg-[#fde8e1] rotate-12 anim-float delay-1" aria-hidden="true" />
            <div className="absolute top-1/2 -left-10 w-16 h-16 rounded-full bg-[#dbeafe]/70 anim-pulse-soft hidden sm:block" aria-hidden="true" />

            <div className="absolute top-8 -right-6 sm:-right-12 w-[62%] h-[68%] rounded-3xl rotate-6 bg-gradient-to-br from-[#ebe6ff] via-[#dbeafe] to-[#fce7f3] hidden sm:block anim-float-slow delay-2" aria-hidden="true" />

            {floatingIcons.map((item) => (
              <div
                key={item.id}
                className={`absolute z-20 hidden sm:flex items-center justify-center w-14 h-14 rounded-2xl bg-white border border-[#ece8f8] shadow-[0_10px_24px_-10px_rgba(31,35,71,0.25)] ${item.className}`}
                aria-hidden="true"
              >
                <TechIcon id={item.id} size={28} />
              </div>
            ))}

            <div className="portrait-frame">
              <div className="rounded-[1.45rem] overflow-hidden bg-[#efeaff] aspect-[4/5]">
                <img
                  src={Leago}
                  alt="Portrait of Shalang Leago"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            <div className="float-badge absolute -left-2 sm:-left-10 bottom-20 px-4 py-3 anim-float-slow z-20">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-0.5">Currently</p>
              <p className="text-[13px] font-bold text-ink leading-snug">Advanced Diploma</p>
              <p className="text-[11px] text-ink-muted">Computer Science</p>
            </div>

            <div className="float-badge absolute -right-2 sm:-right-8 top-16 px-4 py-3 anim-float delay-2 z-20">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#e86a5a] mb-0.5">Based in</p>
              <p className="text-[13px] font-bold text-ink leading-snug">{locationParts.slice(0, 2).join(', ')}</p>
              <p className="text-[11px] text-ink-muted">{locationParts[2]}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={100} className="pb-10">
        <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/70 backdrop-blur-sm border border-[#ebe7f8] rounded-2xl px-4 sm:px-6 py-4 text-center sm:text-left">
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-primary">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="text-[12px] sm:text-[13px] font-medium text-ink-muted mt-1 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>

    <div className="relative border-y border-[#e9e4f7] bg-white/70 backdrop-blur-sm py-5">
      <div className="shell mb-3 flex items-center justify-between gap-4">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-ink-muted">Technologies I work with</p>
        <span className="hidden sm:inline-flex text-[11px] font-semibold text-primary bg-[#f3f0ff] px-3 py-1 rounded-full">Real tools, real projects</span>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {[...marqueeLogos, ...marqueeLogos].map((id, index) => (
            <TechBadge key={`${id}-${index}`} id={id} size={20} className="!py-2.5 !px-4 !rounded-2xl bg-white shadow-sm" />
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Portfolio = () => {
  const scrolled = useScrolled(500);

  useEffect(() => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-primary focus:rounded-lg focus:shadow-lg"
      >
        Skip to content
      </a>

      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Contacts />
      </main>

      <a
        href="#contact"
        aria-label="Go to contact section"
        className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#6d4de3] to-[#5a8af2] text-white font-display text-sm font-bold shadow-[0_14px_30px_-10px_rgba(109,77,227,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-10px_rgba(109,77,227,0.75)] ${
          scrolled ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
      >
        <FaEnvelope size={15} />
        <span className="hidden sm:inline">Let&apos;s talk</span>
      </a>
    </div>
  );
};

export default Portfolio;
