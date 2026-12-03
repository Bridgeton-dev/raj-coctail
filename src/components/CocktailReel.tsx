import React, { useEffect, useRef, useState } from 'react';
import { COCKTAILS } from '../data/restaurantData';

const TYPING_WORDS = ['WILDLY', 'SERIOUSLY', 'DELICIOUSLY'];

export const CocktailReel: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [typed, setTyped] = useState('WILDLY');

  // Typing / deleting headline animation
  useEffect(() => {
    const target = TYPING_WORDS[wordIdx];
    let charIndex = target.length;
    let deleting = false;
    let timer: number;

    const tick = () => {
      if (!deleting) {
        if (charIndex < target.length) {
          charIndex++;
          setTyped(target.slice(0, charIndex));
          timer = window.setTimeout(tick, 85);
        } else {
          deleting = true;
          timer = window.setTimeout(tick, 1700);
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
          setTyped(target.slice(0, charIndex));
          timer = window.setTimeout(tick, 45);
        } else {
          setWordIdx((prev) => (prev + 1) % TYPING_WORDS.length);
        }
      }
    };

    charIndex = 0;
    setTyped('');
    timer = window.setTimeout(tick, 200);
    return () => clearTimeout(timer);
  }, [wordIdx]);

  // Vertical scroll -> Horizontal movement on desktop
  useEffect(() => {
    let rafId = 0;
    let currentX = 0;
    let lastTargetX = 0;

    const update = () => {
      const sec = sectionRef.current;
      const track = trackRef.current;
      if (!sec || !track) return;

      if (window.innerWidth < 1024) {
        track.style.transform = 'none';
        return;
      }

      const rect = sec.getBoundingClientRect();
      const totalScrollable = sec.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const raw = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      const maxTranslate = Math.max(track.scrollWidth - window.innerWidth + 120, 0);
      const targetX = -raw * maxTranslate;

      currentX += (targetX - currentX) * 0.12;
      const velocity = targetX - lastTargetX;
      lastTargetX = targetX;

      track.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;
      setProgress(raw);
      setTilt(Math.max(Math.min(velocity * 0.14, 5), -5));

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeCocktailNum = Math.min(
    COCKTAILS.length,
    Math.max(1, Math.round(progress * (COCKTAILS.length - 1)) + 1)
  );

  return (
    <section
      id="cocktails"
      ref={sectionRef}
      className="relative bg-white lg:h-[260vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between overflow-hidden pt-20 pb-8">
        {/* Wavy Crimson Jelly Ribbon */}
        <div className="w-full overflow-hidden -mx-2 select-none">
          <div className="relative bg-[#5b0b1d] py-3 -rotate-1 scale-105 shadow-md border-y border-[#f7c927]/25">
            <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-anton tracking-[0.18em] text-[#f5ebd8] uppercase whitespace-nowrap">
              {[
                'NEGRONI',
                'LYCHEE SPRITZ',
                'CHAMPAGNE NIGHTS',
                'SUNSET SESSIONS',
                'NEON FRIDAYS',
                'OOLONG FASHIONED',
                'YUZU SUNSET',
                'SICHUAN RITA',
              ]
                .concat([
                  'NEGRONI',
                  'LYCHEE SPRITZ',
                  'CHAMPAGNE NIGHTS',
                  'SUNSET SESSIONS',
                  'NEON FRIDAYS',
                  'OOLONG FASHIONED',
                ])
                .map((name, i) => (
                  <span key={i} className="flex items-center gap-8">
                    <span>{name}</span>
                    <span className="text-[#f7c927] text-xs">◆</span>
                  </span>
                ))}
            </div>
          </div>
        </div>

        {/* Big Headline */}
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-10 pt-6">
          <h2 className="font-wide uppercase text-3xl sm:text-5xl lg:text-6xl text-[#b51232] leading-[0.95] tracking-tight">
            <span className="inline-block min-w-[200px] text-[#f7c927] bg-[#3a170a] px-3 py-1 rounded-lg mr-3">
              {typed || '\u00A0'}
              <span className="animate-pulse">|</span>
            </span>
            <span className="text-[#b51232]">DELICIOUS.</span>
          </h2>
        </div>

        {/* Horizontal Cards Track */}
        <div className="relative w-full overflow-x-auto lg:overflow-visible no-scrollbar px-5 sm:px-10 py-6">
          <div
            ref={trackRef}
            className="flex gap-6 sm:gap-8 w-max items-end will-change-transform"
          >
            {COCKTAILS.map((c, idx) => (
              <div
                key={c.id}
                style={{
                  transform: `rotate(${(idx % 2 === 0 ? -1.5 : 1.5) + tilt}deg)`,
                }}
                className="relative w-[250px] sm:w-[290px] h-[340px] sm:h-[390px] rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.18)] bg-neutral-900 shrink-0 transition-transform duration-150 group"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Big Orange-Red Number */}
                <span className="font-anton absolute -top-2 right-3 text-6xl sm:text-7xl text-[#ff4d1c] drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] select-none">
                  {c.num}
                </span>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11px] font-bold text-[#f7c927] mb-1">₹{c.price}</p>
                  <h3 className="font-anton text-3xl uppercase leading-none mb-1.5">
                    {c.name}
                  </h3>
                  <p className="text-xs text-white/75 line-clamp-2">{c.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-10 flex items-center justify-end gap-3 text-xs font-extrabold tracking-[0.16em] text-[#b51232]">
          <span>SCROLL →</span>
          <div className="w-24 h-1 rounded-full bg-neutral-200 overflow-hidden">
            <div
              className="h-full bg-[#b51232] transition-all duration-150"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </div>
          <span>
            {String(activeCocktailNum).padStart(2, '0')} /{' '}
            {String(COCKTAILS.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
};
