import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OFFER_SLIDES } from '../data/restaurantData';

export const OfferSlider: React.FC = () => {
  const [index, setIndex] = useState(0);
  const slide = OFFER_SLIDES[index];

  const prev = () => setIndex((i) => (i - 1 + OFFER_SLIDES.length) % OFFER_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % OFFER_SLIDES.length);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto relative">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#6d061a] via-[#990c28] to-[#520413] offer-sunburst shadow-[0_24px_70px_rgba(125,10,33,0.32)] p-7 sm:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8">
            {/* Left Copy */}
            <div className="md:col-span-6 z-10">
              <p className="text-[11px] font-extrabold tracking-[0.22em] text-white/80 uppercase">
                RAJ COCKTAIL
              </p>
              <p className="text-[9px] font-bold tracking-[0.25em] text-[#f7c927] uppercase mb-4">
                CHINESE KITCHEN &amp; BAR
              </p>

              <p className="font-script text-3xl sm:text-4xl text-[#f7c927] -rotate-2 mb-1">
                {slide.scriptTop}
              </p>
              <h2 className="font-anton text-5xl sm:text-6xl uppercase leading-[0.9] tracking-tight">
                <span className="block text-white">{slide.titleMain}</span>
                <span className="block text-[#f7c927]">{slide.titleSub}</span>
              </h2>
              <p className="font-script text-2xl sm:text-3xl text-white/95 underline decoration-[#f7c927] underline-offset-4 mt-2 mb-7">
                {slide.scriptBottom}
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  onClick={scrollToBooking}
                  className="px-6 py-3 rounded-full bg-[#f7c927] hover:bg-[#ffd84a] text-[#3a170a] text-xs font-extrabold tracking-[0.14em] uppercase shadow-lg transition cursor-pointer"
                >
                  {slide.cta}
                </button>
                <div className="leading-tight">
                  <span className="font-anton text-2xl text-[#f7c927] block">24/7</span>
                  <span className="font-script text-lg text-white/90">Table &amp; Pre-order</span>
                </div>
              </div>
            </div>

            {/* Right Dish + Discount Badge */}
            <div className="md:col-span-6 relative flex items-center justify-center">
              {/* Dashed Discount Circle */}
              <div className="absolute -top-3 right-0 sm:right-4 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#4a0613]/90 border-2 border-dashed border-[#f7c927] flex flex-col items-center justify-center text-center p-2 shadow-xl rotate-12">
                <span className="text-[10px] font-extrabold tracking-widest text-white/80">
                  {slide.discountLabel}
                </span>
                <span className="font-anton text-xl sm:text-2xl text-[#f7c927] leading-none my-0.5">
                  {slide.discountValue}
                </span>
              </div>

              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full p-2 border border-dashed border-white/25">
                <img
                  src={slide.image}
                  alt={slide.titleMain}
                  className="w-full h-full rounded-full object-cover shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          </div>

          <p className="mt-6 text-right text-[10px] font-bold tracking-[0.25em] text-[#f7c927]/75 uppercase">
            WWW.RAJ-COCTAIL.VERCEL.APP
          </p>
        </div>

        {/* Prev / Next Floating Arrows */}
        <button
          onClick={prev}
          className="absolute left-0 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 shadow-lg hover:bg-[#f7c927] flex items-center justify-center transition cursor-pointer"
          aria-label="Previous offer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="absolute right-0 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 shadow-lg hover:bg-[#f7c927] flex items-center justify-center transition cursor-pointer"
          aria-label="Next offer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {OFFER_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === index ? 'w-8 bg-[#b51232]' : 'w-2 bg-neutral-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
