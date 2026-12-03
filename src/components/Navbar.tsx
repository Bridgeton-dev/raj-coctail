import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpen3D: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'HOME' },
  { id: 'cocktails', label: 'COCKTAILS' },
  { id: 'menu-book', label: 'MENU' },
  { id: 'kitchen', label: 'KITCHEN' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpen3D }) => {
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav className="max-w-6xl mx-auto pointer-events-auto rounded-full bg-gradient-to-r from-[#6c091c] via-[#900d27] to-[#6c091c] border border-[#f7c927]/50 shadow-[0_12px_36px_rgba(0,0,0,0.35)] px-3 sm:px-5 py-2 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2 text-left group cursor-pointer"
          aria-label="Raj Cocktail Home"
        >
          <div className="flex flex-col leading-none">
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#f7c927]">THE</span>
            <span className="font-wide text-lg sm:text-xl text-white tracking-tight flex items-center gap-0.5">
              RAJ
              <span className="inline-block w-2 h-2 rounded-full bg-[#f7c927] mb-2 animate-pulse" />
            </span>
          </div>
          <span className="hidden xl:inline-block text-[10px] font-semibold tracking-[0.18em] text-white/70 border-l border-white/20 pl-2.5">
            COCKTAIL &amp; WOK
          </span>
        </button>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold tracking-[0.12em] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#f7c927] text-[#3a170a] shadow-sm'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right CTAs */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onOpen3D}
            className="px-3.5 py-1.5 rounded-full border border-[#f7c927]/70 text-[11px] font-extrabold tracking-[0.12em] text-white hover:bg-[#f7c927]/15 transition cursor-pointer"
          >
            BOOK IN 3D
          </button>
          <button
            onClick={() => scrollTo('booking')}
            className="pl-4 pr-1.5 py-1.5 rounded-full bg-[#f7c927] hover:bg-[#ffd84a] text-[#3a170a] text-[11px] font-extrabold tracking-[0.1em] flex items-center gap-2 transition shadow-sm cursor-pointer"
          >
            <span>BOOK A TABLE</span>
            <span className="w-6 h-6 rounded-full bg-[#b51232] text-white flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 pointer-events-auto rounded-3xl bg-[#7d0a21] border border-[#f7c927]/40 p-4 shadow-2xl flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-[0.14em] ${
                active === link.id ? 'bg-[#f7c927] text-[#3a170a]' : 'text-white/90'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-2 pt-2 border-t border-white/15">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpen3D();
              }}
              className="flex-1 py-2.5 rounded-full border border-[#f7c927]/70 text-xs font-extrabold text-white"
            >
              BOOK IN 3D
            </button>
            <button
              onClick={() => scrollTo('booking')}
              className="flex-1 py-2.5 rounded-full bg-[#f7c927] text-xs font-extrabold text-[#3a170a]"
            >
              BOOK A TABLE
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
