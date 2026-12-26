import { FaJava } from 'react-icons/fa';
import {
  SiCanva,
  SiCss3,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiSequelize,
  SiTailwindcss,
  SiVite,
  SiWordpress,
} from 'react-icons/si';

const techLogos = {
  javascript: { label: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', bg: '#FFFCE8' },
  java: { label: 'Java', Icon: FaJava, color: '#E76F00', bg: '#FFF4EB' },
  python: { label: 'Python', Icon: SiPython, color: '#3776AB', bg: '#EDF5FF' },
  php: { label: 'PHP', Icon: SiPhp, color: '#777BB4', bg: '#F3F2FA' },
  react: { label: 'React', Icon: SiReact, color: '#087EA4', bg: '#EAF9FF' },
  nodejs: { label: 'Node.js', Icon: SiNodedotjs, color: '#3C873A', bg: '#F0FAEF' },
  express: { label: 'Express.js', Icon: SiExpress, color: '#444466', bg: '#F4F4F8' },
  html5: { label: 'HTML5', Icon: SiHtml5, color: '#E34F26', bg: '#FFF1EE' },
  css3: { label: 'CSS3', Icon: SiCss3, color: '#1572B6', bg: '#EEF6FF' },
  tailwind: { label: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4', bg: '#ECFCFF' },
  mysql: { label: 'MySQL', Icon: SiMysql, color: '#4479A1', bg: '#EFF6FA' },
  git: { label: 'Git', Icon: SiGit, color: '#F05032', bg: '#FFF1EE' },
  github: { label: 'GitHub', Icon: SiGithub, color: '#24292F', bg: '#F5F5F7' },
  postman: { label: 'Postman', Icon: SiPostman, color: '#FF6C37', bg: '#FFF3EE' },
  figma: { label: 'Figma', Icon: SiFigma, color: '#A259FF', bg: '#F8F2FF' },
  canva: { label: 'Canva', Icon: SiCanva, color: '#00C4CC', bg: '#EAFBFC' },
  wordpress: { label: 'WordPress', Icon: SiWordpress, color: '#21759B', bg: '#EAF6FA' },
  vite: { label: 'Vite', Icon: SiVite, color: '#646CFF', bg: '#F2F1FF' },
  sequelize: { label: 'Sequelize ORM', Icon: SiSequelize, color: '#0E3B53', bg: '#ECF5F9' },
};

export function TechBadge({ id, size = 22, showLabel = true, className = '' }) {
  const tech = techLogos[id];
  if (!tech) return null;
  const { Icon, label, color, bg } = tech;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-xl border border-[#ece8f8] px-3 py-2 ${className}`}
      style={{ backgroundColor: bg }}
      title={label}
    >
      <Icon size={size} style={{ color }} aria-hidden="true" />
      {showLabel && <span className="text-[13px] font-semibold text-[#3a3f66]">{label}</span>}
    </span>
  );
}

export function TechIcon({ id, size = 24, className = '', color: colorOverride }) {
  const tech = techLogos[id];
  if (!tech) return null;
  const { Icon, label, color } = tech;
  return <Icon size={size} style={{ color: colorOverride || color }} aria-label={label} className={className} />;
}
