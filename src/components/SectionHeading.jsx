import Reveal from './Reveal.jsx';

export default function SectionHeading({ index, eyebrow, title, subtitle, align = 'left', id }) {
  const center = align === 'center';
  return (
    <Reveal className={`mb-12 md:mb-14 ${center ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
        <span className="inline-flex items-center justify-center min-w-[2.2rem] h-8 px-2.5 rounded-full bg-[#efeaff] text-primary text-[11px] font-extrabold tracking-wide">
          {index}
        </span>
        <span className="eyebrow !before:hidden">{eyebrow}</span>
      </div>
      <div className={`flex flex-col gap-5 ${center ? 'items-center' : 'lg:flex-row lg:items-end lg:justify-between'}`}>
        <h2 id={id} className="heading-lg max-w-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className={`body-text max-w-xl text-[0.98rem] ${center ? '' : 'lg:text-left lg:pb-1'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
