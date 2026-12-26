import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { navItems } from '../data/portfolio.js';
import { useScrolled, useScrollSpy } from '../hooks/useMotion.js';
import ArrowUpRight from '../components/ArrowUpRight.jsx';

const sectionIds = navItems.map((item) => item.id);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(20);
  const active = useScrollSpy(sectionIds);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/92 backdrop-blur-xl shadow-[0_4px_24px_-10px_rgba(31,35,71,0.18)] border-b border-[#ece8f8]'
          : 'bg-white/70 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="shell flex items-center justify-between h-[76px] gap-4">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 flex-shrink-0"
          aria-label="Shalang Leago — back to top"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6d4de3] to-[#5a8af2] text-white font-display text-sm font-extrabold shadow-[0_8px_20px_-8px_rgba(109,77,227,0.7)] transition-transform duration-300 group-hover:scale-105">
            SL
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#ff9f8a] border-2 border-white" />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-[16px] font-extrabold tracking-tight text-ink">
              Shalang <span className="text-primary">Leago</span>
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
              Portfolio
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-3 xl:px-3.5 py-2 text-[13px] font-semibold rounded-lg transition-colors duration-200 ${
                      isActive ? 'text-primary' : 'text-ink-soft hover:text-primary hover:bg-[#f7f5ff]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-3 right-3 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#6d4de3] to-[#7aa7f5] transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden xl:inline-flex btn btn-primary !py-2.5 !px-5 !text-[13px]">
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5e0f5] bg-white text-ink hover:border-[#cfc3f8] hover:text-primary transition-colors"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 top-[76px] bg-[#1f2347]/20 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            aria-label="Mobile navigation"
            className="relative border-t border-[#ece8f8] bg-white/98 px-5 pt-4 pb-7 shadow-[0_20px_40px_-20px_rgba(31,35,71,0.25)]"
          >
            <ul className="space-y-1.5">
              {navItems.map((item, index) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#f3f0ff] text-primary border border-[#ddd5fb]'
                          : 'text-ink-soft hover:bg-[#f8f7ff] hover:text-primary border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`text-[11px] font-extrabold ${isActive ? 'text-primary' : 'text-[#b8b1d6]'}`}>
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight size={13} className={isActive ? 'text-primary' : 'text-[#b8b1d6]'} />
                    </a>
                  </li>
                );
              })}
            </ul>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn btn-primary w-full mt-5">
              Let&apos;s Talk
              <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
