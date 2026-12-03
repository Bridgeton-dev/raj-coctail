import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';

interface FireAndSteamProps {
  onOpen3D: () => void;
}

export const FireAndSteam: React.FC<FireAndSteamProps> = ({ onOpen3D }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(32);
  const [userTouched, setUserTouched] = useState(false);
  const draggingRef = useRef(false);

  // Gentle auto-sweep until user interacts
  useEffect(() => {
    if (userTouched) return;
    let frame = 0;
    let raf = 0;
    const animate = () => {
      frame += 0.015;
      setSplitPct(50 + Math.sin(frame) * 28);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [userTouched]);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(Math.max(pct, 8), 92));
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white py-16 sm:py-24 overflow-hidden">
      {/* Outlined Background Marquee Top */}
      <div className="pointer-events-none select-none overflow-hidden -mb-6">
        <div className="animate-marquee flex gap-10 font-wide text-5xl sm:text-7xl uppercase text-outline-crimson whitespace-nowrap">
          <span>FIRE &amp; STEAM · WOK HEI · DIM SUM · RAJ COCKTAIL ·</span>
          <span>FIRE &amp; STEAM · WOK HEI · DIM SUM · RAJ COCKTAIL ·</span>
        </div>
      </div>

      {/* Main Split Frame */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8">
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            setUserTouched(true);
            draggingRef.current = true;
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerLeave={() => {
            draggingRef.current = false;
          }}
          className="relative h-[420px] sm:h-[540px] w-full rounded-3xl overflow-hidden shadow-[0_26px_70px_rgba(0,0,0,0.22)] select-none cursor-ew-resize bg-neutral-950"
        >
          {/* Right Layer: Steam Station */}
          <img
            src="https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1500&q=80"
            alt="Bamboo Steam Station"
            className="absolute inset-0 w-full h-full object-cover brightness-75"
          />

          {/* Left Layer: Fire Wok Station (clipped by splitPct) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1500&q=80"
              alt="Wok Fire Station"
              className="absolute inset-0 w-full h-full object-cover brightness-85"
            />
          </div>

          {/* Dark gradient for legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />

          {/* Divider Line + Handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.6)] z-20"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-neutral-900 shadow-xl flex items-center justify-center">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
          </div>

          {/* Center Copy */}
          <div className="pointer-events-none relative z-10 h-full flex flex-col items-center justify-between p-6 sm:p-10 text-center text-white">
            <div className="mt-2">
              <h2 className="font-wide uppercase text-2xl sm:text-4xl leading-tight">
                <span className="block text-white">TWO STATIONS.</span>
                <span className="block text-[#f7c927]">ONE KITCHEN.</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80 mt-1 mb-4">
                Watch both stations fire up from your table.
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToBooking();
                }}
                className="pointer-events-auto px-5 py-2.5 rounded-full bg-[#f7c927] hover:bg-[#ffd84a] text-[#3a170a] text-xs font-extrabold tracking-[0.12em] uppercase inline-flex items-center gap-2 shadow-lg transition cursor-pointer"
              >
                <span>BOOK A RESERVATION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Station Labels */}
            <div className="w-full flex items-end justify-between text-left">
              <div>
                <span className="text-[10px] font-extrabold text-[#f7c927] tracking-widest block">
                  02
                </span>
                <p className="font-anton italic text-3xl sm:text-5xl uppercase leading-none text-white/90">
                  FIRE
                </p>
                <p className="text-[10px] font-bold tracking-[0.16em] text-white/75 uppercase">
                  WOK HEI AT 400°
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-extrabold text-[#f7c927] tracking-widest block">
                  03
                </span>
                <p className="font-anton italic text-3xl sm:text-5xl uppercase leading-none text-white/90">
                  STEAM
                </p>
                <p className="text-[10px] font-bold tracking-[0.16em] text-white/75 uppercase">
                  BAMBOO, SLOW &amp; SOFT
                </p>
              </div>
            </div>
          </div>

          {/* Top-Right 3D Venue Card */}
          <div className="hidden sm:block absolute top-5 right-5 z-30 rounded-2xl bg-black/65 backdrop-blur-md border border-white/15 p-4 text-white text-center shadow-xl">
            <p className="text-[9px] font-bold tracking-[0.2em] text-[#f7c927] uppercase">
              TONIGHT · FROM 6 PM
            </p>
            <p className="font-bold text-sm mt-0.5 mb-3">Pick your seat in 3D</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpen3D();
              }}
              className="px-4 py-2 rounded-full bg-white text-neutral-900 hover:bg-[#f7c927] text-[10px] font-extrabold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>EXPLORE THE VENUE</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Outlined Background Marquee Bottom */}
      <div className="pointer-events-none select-none overflow-hidden -mt-5">
        <div className="animate-marquee flex gap-10 font-wide text-5xl sm:text-7xl uppercase text-outline-crimson whitespace-nowrap">
          <span>FLAME MADE TO ORDER · TEA PAIRING · BEACH TERRACE ·</span>
          <span>FLAME MADE TO ORDER · TEA PAIRING · BEACH TERRACE ·</span>
        </div>
      </div>
    </section>
  );
};
