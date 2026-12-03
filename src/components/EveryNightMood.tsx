import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MOOD_NIGHTS } from '../data/restaurantData';

export const EveryNightMood: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>('sichuan-rita');

  const doubled = [...MOOD_NIGHTS, ...MOOD_NIGHTS];

  return (
    <section className="bg-white py-10 sm:py-16 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto rounded-[2.2rem] bg-[#b51232] py-14 sm:py-20 overflow-hidden shadow-[0_24px_70px_rgba(181,18,50,0.28)]">
        {/* Header */}
        <div className="px-6 sm:px-12 flex flex-col lg:flex-row lg:items-baseline gap-2 lg:gap-8 mb-12">
          <span className="text-xs font-extrabold tracking-[0.22em] text-[#f7c927] uppercase shrink-0">
            AT THE BAR THIS WEEK
          </span>
          <h2 className="font-wide uppercase text-3xl sm:text-5xl text-white tracking-tight">
            EVERY NIGHT HAS A MOOD.
          </h2>
        </div>

        {/* Auto-Scrolling Tilted Cards */}
        <div className={`w-full overflow-hidden pause-on-hover ${activeId ? 'marquee-paused' : ''}`}>
          <div className="animate-marquee-slow flex items-start gap-6 px-6 py-4">
            {doubled.map((night, idx) => {
              const key = `${night.id}-${idx}`;
              const isOpen = activeId === night.id;
              return (
                <div
                  key={key}
                  onMouseEnter={() => setActiveId(night.id)}
                  onClick={() => setActiveId(isOpen ? null : night.id)}
                  style={{
                    transform: isOpen ? 'rotate(0deg) translateY(-10px)' : `rotate(${night.tilt})`,
                  }}
                  className="w-[260px] sm:w-[290px] shrink-0 rounded-2xl bg-white p-2 shadow-[0_18px_40px_rgba(0,0,0,0.25)] transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-56 rounded-xl overflow-hidden">
                    <img
                      src={night.image}
                      alt={night.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#f7c927] text-[#3a170a] text-[10px] font-extrabold tracking-[0.12em] uppercase shadow">
                      {night.dayPill}
                    </span>
                  </div>

                  <div className="px-2.5 pt-3 pb-2 flex items-center justify-between">
                    <h3 className="font-anton text-2xl text-[#b51232] uppercase">
                      {night.title}
                    </h3>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                        isOpen
                          ? 'bg-[#b51232] text-white'
                          : 'bg-rose-50 text-[#b51232]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {isOpen && (
                    <div className="px-2.5 pb-3 pt-2 border-t border-neutral-100 text-xs">
                      <div className="flex items-center justify-between text-neutral-400 mb-1">
                        <span>When</span>
                        <span className="font-extrabold text-neutral-800 uppercase">
                          {night.when}
                        </span>
                      </div>
                      <p className="text-neutral-600 leading-relaxed">{night.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
