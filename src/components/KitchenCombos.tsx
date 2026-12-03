import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { COMBO_DEALS } from '../data/restaurantData';
import { ScrollReveal } from './ScrollReveal';

export const KitchenCombos: React.FC = () => {
  const scrollToMenu = () => {
    document.getElementById('menu-book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="kitchen" className="relative bg-neutral-100 pb-20">
      {/* Full-Width Kitchen Hero */}
      <div className="relative h-[440px] sm:h-[520px] w-full overflow-hidden bg-neutral-950">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80"
          alt="Raj Cocktail Wok Station"
          className="absolute inset-0 w-full h-full object-cover opacity-65 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#f7c927] uppercase mb-3">
            <span className="w-5 h-px bg-[#f7c927]" />
            <span>THE KITCHEN</span>
          </div>

          <h2 className="font-anton uppercase text-4xl sm:text-6xl text-white leading-[0.95] max-w-2xl mb-4">
            CLEAN FLAVOURS, FIERCE FIRE,{' '}
            <span className="text-[#f7c927]">HONEST</span> INGREDIENTS
          </h2>

          <p className="text-sm sm:text-base text-white/80 max-w-lg mb-6">
            No clutter, no shortcuts. A seasoned wok, a hot flame, and ingredients that speak for
            themselves — filmed live on our line.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={scrollToMenu}
              className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-[#f7c927] text-white hover:text-[#3a170a] border border-white/25 text-xs font-extrabold tracking-[0.14em] uppercase flex items-center gap-2 backdrop-blur-sm transition cursor-pointer"
            >
              <span>SEE THE MENU</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="mt-8 text-[11px] font-bold tracking-[0.22em] text-white/60 uppercase">
            <span className="text-[#f7c927] mr-2">01</span> FULL FLAME · LIVE FROM THE LINE
          </p>
        </div>
      </div>

      {/* Overlapping Combo Cards */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 -mt-16 sm:-mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMBO_DEALS.map((combo, idx) => {
            const saving = combo.oldPrice - combo.price;
            return (
              <ScrollReveal key={combo.id} delay={idx * 90} className="h-full">
                <div className="h-full rounded-2xl bg-white overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition duration-300 flex flex-col">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={combo.image}
                    alt={combo.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#f7c927] text-[#3a170a] text-[10px] font-extrabold tracking-[0.1em] uppercase shadow">
                    {combo.tag}
                  </span>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-bold tracking-[0.12em] uppercase">
                    {combo.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-neutral-900 text-[11px] font-bold flex items-center gap-1 shadow">
                    <span>{combo.rating}</span>
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-neutral-400">| {combo.reviews}</span>
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-anton text-xl text-neutral-900 uppercase mb-0.5">
                      {combo.title}
                    </h3>
                    <p className="text-xs font-medium text-[#b51232]">{combo.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-3 border-t border-neutral-100">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-neutral-400 line-through">
                        ₹{combo.oldPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="font-anton text-2xl text-neutral-900">
                        ₹{combo.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      Save ₹{saving.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
