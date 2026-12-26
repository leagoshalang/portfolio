import { FaBriefcase, FaGraduationCap, FaHeart, FaLightbulb, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/portfolio.js';

const highlights = [
  { icon: FaGraduationCap, label: 'Education', value: 'Diploma completed', note: 'Advanced Diploma in progress', color: '#6d4de3', bg: '#f0ecff' },
  { icon: FaBriefcase, label: 'Experience', value: '2 internship roles', note: 'Development, support & analysis', color: '#3b82f6', bg: '#ebf3ff' },
  { icon: FaMapMarkerAlt, label: 'Based in', value: profile.location, note: profile.relocation, color: '#e86a5a', bg: '#fff1ef' },
  { icon: FaHeart, label: 'Driven by', value: 'Curiosity & growth', note: 'Always learning, always building', color: '#1a9e7a', bg: '#ecfaf6' },
];

const interests = [
  { name: 'Software Development', tone: '#f0ecff', dot: '#6d4de3' },
  { name: 'Software Engineering', tone: '#e8f3ff', dot: '#4f74e8' },
  { name: 'Data Science & Analysis', tone: '#f5f0ff', dot: '#8b5cf6' },
  { name: 'Backend Development', tone: '#ebf3ff', dot: '#3b82f6' },
  { name: 'IT Support & Systems Support', tone: '#ecfaf6', dot: '#1a9e7a' },
  { name: 'Business Analysis', tone: '#fff7ed', dot: '#f59a6a' },
  { name: 'UI/UX Design', tone: '#fff1ef', dot: '#e86a5a' },
];

const About = () => (
  <section id="about" className="section-shell bg-white relative">
    <div className="absolute top-0 right-0 w-72 h-72 bg-[#f3f0ff] rounded-full blur-3xl opacity-70 -translate-y-1/3 translate-x-1/4 pointer-events-none" aria-hidden="true" />
    <div className="shell relative">
      <SectionHeading
        index="01"
        eyebrow="About Me"
        title={<>A curious mind with a <span className="gradient-text">passion for technology.</span></>}
        subtitle="I like understanding how systems work — and making them work better for people."
      />

      <div className="grid lg:grid-cols-[1fr_1fr] gap-12 xl:gap-16 items-start">
        <Reveal>
          <div className="space-y-5">
            <p className="body-text text-[1.05rem]">
              I&apos;m <span className="font-bold text-ink">{profile.name}</span>, a Computer Science graduate from{' '}
              <span className="font-semibold text-primary">Tshwane University of Technology (TUT)</span>. My Diploma
              focused on <span className="font-semibold text-ink">Software Development and Software Engineering</span>,
              and I&apos;m currently pursuing an{' '}
              <span className="font-semibold text-ink">Advanced Diploma in Computer Science</span> at the Soshanguve
              Campus, focusing on <span className="font-semibold text-ink">Data Science, Software Engineering and Analysis</span>.
            </p>
            <p className="body-text">
              My work spans three connected areas:{' '}
              <span className="font-semibold text-ink">software development</span> — building applications and software
              solutions; <span className="font-semibold text-ink">software engineering</span> — designing, developing,
              integrating and improving software systems; and{' '}
              <span className="font-semibold text-ink">data science and analysis</span> — using data and analytical
              approaches to understand problems and support decision-making.
            </p>
            <p className="body-text">
              My path combines practical software development experience with exposure to technical support and
              business analysis — I approach problems with curiosity, structure, and a willingness to keep learning.
            </p>

            <div className="pt-4">
              <p className="text-sm font-bold text-ink mb-4 flex items-center gap-2">
                <FaLightbulb className="text-[#f59a6a]" />
                Areas I&apos;m interested in
              </p>
              <div className="flex flex-wrap gap-2.5">
                {interests.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold text-ink-soft border border-[#ece8f8]"
                    style={{ backgroundColor: item.tone }}
                  >
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.dot }} />
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative rounded-2xl overflow-hidden h-44 sm:h-52 mb-5 border border-[#ebe7f8] bg-gradient-to-br from-[#6d4de3] via-[#5a8af2] to-[#34c9a3] shadow-[0_14px_34px_-18px_rgba(31,35,71,0.25)]">
            <div className="dot-pattern absolute inset-0 opacity-[0.18] pointer-events-none" aria-hidden="true" />
            <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/15 blur-xl pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-4 left-5 right-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">How I work</p>
              <p className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug mt-0.5">
                Curious. Structured. Always learning.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="card card-lift p-6">
                  <div className="icon-box mb-4" style={{ backgroundColor: item.bg, color: item.color }}>
                    <Icon size={20} />
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted mb-1">{item.label}</p>
                  <p className="font-display text-[17px] font-bold text-ink leading-snug">{item.value}</p>
                  <p className="text-[13px] text-ink-muted mt-1.5 leading-relaxed">{item.note}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 card p-6 bg-gradient-to-r from-[#f7f4ff] to-[#f0f7ff] border-[#e6e0f8]">
            <div className="flex items-start gap-4">
              <div className="icon-box bg-white text-primary border border-[#ebe7f8] shadow-sm flex-shrink-0">
                <FaLightbulb size={20} />
              </div>
              <div>
                <p className="font-display font-bold text-ink text-[15px]">My approach</p>
                <p className="text-[14px] text-ink-soft leading-relaxed mt-1">
                  I bring together technical skills, analytical thinking, and a genuine interest in how technology
                  can solve real problems for people and organisations.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
