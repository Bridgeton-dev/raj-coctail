import React, { useState } from 'react';
import { DINING_STRIPS } from '../data/restaurantData';

export const DiningStrips: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(1); // Dim Sum open by default

  return (
    <section id="dining" className="bg-white py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 text-[11px] font-extrabold tracking-[0.25em] text-[#b51232] uppercase mb-2">
            <span className="w-6 h-px bg-[#b51232]/40" />
            <span>FOOD &amp; DRINKS</span>
            <span className="w-6 h-px bg-[#b51232]/40" />
          </div>
          <h2 className="font-anton text-4xl sm:text-6xl text-[#b51232] uppercase tracking-tight mb-3">
            DINING AT RAJ COCKTAIL
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 max-w-xl mx-auto">
            A concise kitchen menu: honest plates built around clean ingredients and careful fire.
          </p>
        </div>

        {/* Desktop Horizontal Expanding Strips */}
        <div className="hidden lg:flex gap-2.5 h-[480px] w-full">
          {DINING_STRIPS.map((strip, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <button
                key={strip.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-2xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer text-left focus:outline-none ${
                  isOpen ? 'flex-[5]' : 'flex-[0.65] hover:flex-[0.85]'
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  className={`absolute inset-0 w-full h-full object-cover transition duration-700 ${
                    isOpen ? 'scale-100 brightness-90' : 'scale-110 brightness-65'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* Expanded Content */}
                {isOpen ? (
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-[10px] font-extrabold tracking-[0.22em] text-[#f7c927] uppercase mb-1">
                      {strip.eyebrow}
                    </p>
                    <h3 className="font-anton italic text-4xl uppercase leading-none mb-1.5">
                      {strip.title}
                    </h3>
                    <p className="text-xs text-white/80 max-w-sm">{strip.description}</p>
                  </div>
                ) : (
                  <div className="absolute inset-x-0 bottom-6 flex items-center justify-center">
                    <span
                      className="text-[11px] font-extrabold tracking-[0.22em] text-white/90 uppercase whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {strip.label}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Stacked Strips */}
        <div className="lg:hidden flex flex-col gap-2.5">
          {DINING_STRIPS.map((strip, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <button
                key={strip.id}
                onClick={() => setActiveIdx(idx)}
                className={`relative w-full rounded-2xl overflow-hidden transition-all duration-400 text-left ${
                  isOpen ? 'h-60' : 'h-16'
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  className="absolute inset-0 w-full h-full object-cover brightness-75"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 h-full p-4 flex flex-col justify-end text-white">
                  {isOpen ? (
                    <>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-[#f7c927]">
                        {strip.eyebrow}
                      </span>
                      <h3 className="font-anton italic text-2xl uppercase">{strip.title}</h3>
                      <p className="text-xs text-white/80 mt-0.5">{strip.description}</p>
                    </>
                  ) : (
                    <span className="text-xs font-extrabold tracking-[0.2em] uppercase">
                      {strip.label}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
