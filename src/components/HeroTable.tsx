import React, { useState, useRef, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';
import { BRAND, SIGNATURE_DISHES, TICKER_ITEMS, Dish } from '../data/restaurantData';

interface HeroTableProps {
  onAddToTable: (dish: Dish) => void;
}

export const HeroTable: React.FC<HeroTableProps> = ({ onAddToTable }) => {
  const [currentIndex, setCurrentIndex] = useState(2); // Start on Kung Pao Prawns (03 / 08)
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [detailDish, setDetailDish] = useState<Dish | null>(null);
  const dragStartRef = useRef<{ x: number; dragging: boolean }>({ x: 0, dragging: false });

  const total = SIGNATURE_DISHES.length;
  const activeDish = SIGNATURE_DISHES[currentIndex];
  const stepDeg = 360 / total;
  const tableRotation = -currentIndex * stepDeg + dragOffset;

  const isOpenNow = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    if (BRAND.openHours.closedDays.includes(day)) return false;
    const mins = now.getHours() * 60 + now.getMinutes();
    const openMins = BRAND.openHours.openHour * 60;
    const closeMins = BRAND.openHours.closeHour * 60 + BRAND.openHours.closeMinute;
    return mins >= openMins && mins <= closeMins;
  }, []);

  const goTo = (idx: number) => {
    const wrapped = ((idx % total) + total) % total;
    setCurrentIndex(wrapped);
    setDragOffset(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, dragging: true };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current.dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    setDragOffset(dx * 0.24);
  };

  const handlePointerUp = () => {
    if (!dragStartRef.current.dragging) return;
    dragStartRef.current.dragging = false;
    setIsDragging(false);
    if (Math.abs(dragOffset) > 10) {
      const steps = Math.round(-dragOffset / stepDeg);
      if (steps !== 0) {
        goTo(currentIndex + steps);
        return;
      }
    }
    setDragOffset(0);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#321208] via-[#59230e] to-[#7d3616] text-white flex flex-col justify-between pt-20 pb-10"
    >
      {/* Subtle warm radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_55%,rgba(247,201,39,0.12),transparent_55%)]" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 items-center px-5 sm:px-10 gap-8 py-6">
        {/* Left: Dish Details */}
        <div className="lg:col-span-5 flex flex-col items-start z-20">
          <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-white/80 uppercase mb-4">
            <span className="text-[#ff6a3d] text-xs font-black">锅气</span>
            <span className="w-5 h-px bg-white/40" />
            <span>{BRAND.name} · {BRAND.tagline}</span>
          </div>

          <div key={activeDish.id} className="animate-hero-text">
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#f7c927]/90 mb-2">
              <span>{String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
              <span className="w-8 h-px bg-white/30" />
              <span className="uppercase">{activeDish.category}</span>
            </div>

            <h1 className="font-anton uppercase leading-[0.94] text-5xl sm:text-6xl xl:text-[74px] tracking-tight mb-4">
              <span className="block text-white">{activeDish.titleTop}</span>
              <span className="block text-[#f7c927]">{activeDish.titleBottom}</span>
            </h1>

            <p className="text-sm sm:text-base text-white/80 max-w-md leading-relaxed mb-6">
              {activeDish.description}
            </p>

            {/* Price + View the Dish */}
            <div className="flex flex-wrap items-center gap-4 mb-7">
              <div className="flex items-center gap-2">
                <span
                  className={`w-4 h-4 rounded-sm border flex items-center justify-center ${
                    activeDish.veg ? 'border-emerald-400' : 'border-rose-400'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activeDish.veg ? 'bg-emerald-400' : 'bg-rose-500'
                    }`}
                  />
                </span>
                <span className="font-anton text-3xl sm:text-4xl text-white">₹{activeDish.price}</span>
              </div>

              <button
                onClick={() => setDetailDish(activeDish)}
                className="px-5 py-2.5 rounded-full bg-white hover:bg-[#f7c927] text-[#3a170a] text-xs font-extrabold tracking-[0.14em] uppercase flex items-center gap-2 shadow-lg transition cursor-pointer"
              >
                <span>VIEW THE DISH</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Arrows & Progress Dashes */}
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={() => goTo(currentIndex - 1)}
              className="w-10 h-10 rounded-full border border-white/25 hover:border-[#f7c927] hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
              aria-label="Previous dish"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {SIGNATURE_DISHES.map((d, idx) => (
                <button
                  key={d.id}
                  onClick={() => goTo(idx)}
                  aria-label={`Select ${d.name}`}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex ? 'w-7 bg-[#f7c927]' : 'w-3 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(currentIndex + 1)}
              className="w-10 h-10 rounded-full border border-white/25 hover:border-[#f7c927] hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
              aria-label="Next dish"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] font-semibold tracking-[0.18em] text-white/55 uppercase">
            DRAG THE TABLE · TAP THE DISH TO SEE WHAT&apos;S INSIDE
          </p>
        </div>

        {/* Right: Rotating Linen Table */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[380px] sm:min-h-[520px] lg:min-h-[600px]">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] lg:w-[680px] lg:h-[680px] lg:translate-x-16 lg:translate-y-8 rounded-full linen-bg shadow-[0_30px_90px_rgba(0,0,0,0.55)] border-[10px] border-[#d6c2a3] select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Subtle circular watermark on linen */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
              <defs>
                <path
                  id="tableCircleText"
                  d="M 200, 200 m -115, 0 a 115,115 0 1,1 230,0 a 115,115 0 1,1 -230,0"
                />
              </defs>
              <circle cx="200" cy="200" r="95" fill="none" stroke="#8b6f4e" strokeWidth="1" />
              <circle cx="200" cy="200" r="135" fill="none" stroke="#8b6f4e" strokeWidth="0.75" />
              <text fill="#6e5539" fontSize="14" fontWeight="700" letterSpacing="6">
                <textPath href="#tableCircleText">
                  RAJ COCKTAIL · SEA · FIRE &amp; SMOKE · WOK HEI ·
                </textPath>
              </text>
            </svg>

            {/* Rotating Ring */}
            <div
              className="absolute inset-0 will-change-transform"
              style={{
                transform: `rotate(${tableRotation}deg)`,
                transition: isDragging
                  ? 'none'
                  : 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {SIGNATURE_DISHES.map((dish, idx) => {
                // Place index 0 at left-front (-150deg) so active dish sits prominently on the left-center of the table
                const baseAngle = idx * stepDeg + 180;
                const isActive = idx === currentIndex;
                return (
                  <div
                    key={dish.id}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `rotate(${baseAngle}deg) translateX(clamp(120px, 22vw, 225px))`,
                    }}
                  >
                    <button
                      onClick={() => (isActive ? setDetailDish(dish) : goTo(idx))}
                      className="relative -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none will-change-transform"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${-baseAngle - tableRotation}deg)`,
                        transition: isDragging
                          ? 'none'
                          : 'transform 900ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                      aria-label={dish.name}
                    >
                      {/* Orange-red painted highlight ring on active dish */}
                      {isActive && (
                        <span className="pointer-events-none absolute -inset-3 sm:-inset-4 rounded-full border-[5px] border-[#e6511e]/80 shadow-[0_0_24px_rgba(230,81,30,0.45)] animate-pulse" />
                      )}
                      <div
                        className={`rounded-full overflow-hidden shadow-[0_14px_28px_rgba(0,0,0,0.38)] transition-transform duration-500 ${
                          isActive
                            ? 'w-28 h-28 sm:w-44 sm:h-44 lg:w-48 lg:h-48 scale-105'
                            : 'w-20 h-20 sm:w-32 sm:h-32 lg:w-36 lg:h-36 opacity-90 group-hover:scale-105'
                        }`}
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover"
                          loading={isActive ? 'eager' : 'lazy'}
                        />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Open Now Pill */}
          <div className="absolute bottom-2 right-2 sm:bottom-6 sm:right-6 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-white">
            <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-[#f7c927]' : 'bg-rose-400'}`} />
            <span>{isOpenNow ? 'OPEN NOW · UNTIL 23:30' : 'OPENS AT 12:00 · UNTIL 23:30'}</span>
          </div>
        </div>
      </div>

      {/* Bottom Crimson Ticker */}
      <div className="relative z-20 w-full bg-[#b51232] border-y border-white/15 py-2 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-[11px] font-extrabold tracking-[0.2em] text-white uppercase whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#f7c927]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Dish Detail Modal with Flying Ingredients */}
      {detailDish && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setDetailDish(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl bg-[#2a1007] border border-[#f7c927]/30 p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDetailDish(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto my-6 flex items-center justify-center">
              {/* Flying loose ingredients */}
              {detailDish.ingredients.map((ing, i) => (
                <div
                  key={i}
                  style={
                    {
                      '--tx': ing.tx,
                      '--ty': ing.ty,
                      '--rot': ing.rot,
                    } as React.CSSProperties
                  }
                  className="animate-ingredient absolute z-20 px-2.5 py-1 rounded-full bg-[#3a170a]/90 border border-[#f7c927]/40 text-xs font-bold flex items-center gap-1.5 shadow-lg whitespace-nowrap"
                >
                  <span>{ing.emoji}</span>
                  <span className="text-[#f7c927]">{ing.label}</span>
                </div>
              ))}

              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-4 ring-[#f7c927]/40">
                <img src={detailDish.image} alt={detailDish.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="text-center">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#f7c927] uppercase mb-1">
                {detailDish.category}
              </p>
              <h3 className="font-anton text-3xl sm:text-4xl uppercase mb-2">{detailDish.name}</h3>
              <p className="text-sm text-white/75 mb-6">{detailDish.description}</p>

              <div className="flex items-center justify-center gap-4">
                <span className="font-anton text-3xl text-[#f7c927]">₹{detailDish.price}</span>
                <button
                  onClick={() => {
                    onAddToTable(detailDish);
                    setDetailDish(null);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#f7c927] hover:bg-[#ffd84a] text-[#3a170a] text-xs font-extrabold tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO MY TABLE</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
