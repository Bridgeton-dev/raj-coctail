import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { BOOK_SPREADS } from '../data/restaurantData';

export const MenuBook: React.FC = () => {
  // 0 = closed cover, 1..BOOK_SPREADS.length = open spread index + 1
  const [spreadPos, setSpreadPos] = useState(1);

  const totalViews = BOOK_SPREADS.length + 1;
  const activeSpread = spreadPos > 0 ? BOOK_SPREADS[spreadPos - 1] : null;

  const goPrev = () => setSpreadPos((p) => Math.max(0, p - 1));
  const goNext = () => setSpreadPos((p) => Math.min(totalViews - 1, p + 1));

  return (
    <section id="menu-book" className="bg-white py-20 sm:py-28 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 text-[11px] font-extrabold tracking-[0.25em] text-[#b51232] uppercase mb-2">
            <span className="w-6 h-px bg-[#b51232]/40" />
            <span>THE MENU</span>
            <span className="w-6 h-px bg-[#b51232]/40" />
          </div>
          <h2 className="font-anton text-4xl sm:text-6xl uppercase tracking-tight">
            <span className="text-[#b51232]">OPEN THE </span>
            <span className="text-[#f7c927]">BOOK</span>
          </h2>
        </div>

        {/* 3D Book Stage */}
        <div className="book-perspective flex justify-center items-center min-h-[460px] sm:min-h-[520px]">
          {spreadPos === 0 ? (
            /* Closed Leather Cover */
            <button
              onClick={() => setSpreadPos(1)}
              className="w-[310px] sm:w-[380px] h-[440px] sm:h-[500px] rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#6d071b] via-[#8c0c25] to-[#4a0412] border-l-[12px] border-[#3a030e] shadow-[0_30px_70px_rgba(0,0,0,0.35)] p-8 flex flex-col justify-between text-center text-white hover:scale-[1.02] transition cursor-pointer"
            >
              <div className="border border-[#f7c927]/40 rounded-xl h-full p-6 flex flex-col items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.28em] text-[#f7c927] uppercase">
                  CHINESE KITCHEN &amp; COCKTAIL BAR
                </span>
                <div>
                  <p className="font-anton text-5xl sm:text-6xl tracking-tight text-white">
                    RAJ
                  </p>
                  <p className="font-anton text-3xl text-[#f7c927] tracking-widest">
                    COCKTAIL
                  </p>
                  <p className="text-xs text-white/70 mt-3">MENU &amp; TASTING BOOK</p>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f7c927] text-[#3a170a] text-xs font-extrabold tracking-widest uppercase">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>TAP TO OPEN</span>
                </span>
              </div>
            </button>
          ) : (
            /* Open Two-Page Spread */
            <div className="w-full max-w-4xl rounded-2xl shadow-[0_28px_70px_rgba(0,0,0,0.18)] border border-neutral-200 overflow-hidden grid grid-cols-1 md:grid-cols-2 bg-[#f3ead9]">
              {/* Left Page */}
              <div className="p-6 sm:p-8 border-b md:border-b-0 md:border-r border-neutral-300/70 bg-gradient-to-r from-[#efe4cf] to-[#f6efe0] flex flex-col justify-between">
                <div>
                  <div className="h-44 sm:h-52 rounded-xl overflow-hidden mb-5 shadow-md">
                    <img
                      src={activeSpread!.leftImage}
                      alt={activeSpread!.chapterTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-anton text-2xl text-[#e0522b] mb-1">
                    {activeSpread!.chineseChar}
                  </p>
                  <h3 className="font-anton text-2xl sm:text-3xl text-[#b51232] uppercase mb-2">
                    {activeSpread!.leftHeadline}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                    {activeSpread!.leftBody}
                  </p>
                </div>

                {/* Mini Table of Contents */}
                <div className="space-y-1.5 pt-4 border-t border-neutral-300/60">
                  {BOOK_SPREADS.slice(0, 5).map((sp, i) => (
                    <button
                      key={sp.id}
                      onClick={() => setSpreadPos(i + 1)}
                      className={`w-full flex items-center justify-between text-xs py-0.5 cursor-pointer hover:text-[#b51232] ${
                        spreadPos === i + 1 ? 'font-bold text-[#b51232]' : 'text-neutral-600'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[#e0522b] font-semibold w-8 text-left">
                          {sp.chineseChar}
                        </span>
                        <span>{sp.chip}</span>
                      </span>
                      <span className="font-mono text-[11px]">
                        {String(i * 2 + 3).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Page */}
              <div className="p-6 sm:p-8 bg-gradient-to-l from-[#efe4cf] to-[#f6efe0] flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-anton text-2xl text-[#e0522b] leading-none">
                        {activeSpread!.chineseChar}
                      </span>
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                          {activeSpread!.chapterNum}
                        </p>
                        <h3 className="font-anton text-3xl sm:text-4xl text-[#b51232] uppercase leading-none">
                          {activeSpread!.chapterTitle}
                        </h3>
                      </div>
                    </div>
                    <span className="px-2.5 py-1.5 rounded bg-[#b51232]/15 border border-[#b51232]/40 text-[#b51232] font-anton text-lg rotate-6">
                      {activeSpread!.chineseChar.slice(0, 1)}
                    </span>
                  </div>

                  <div className="w-full h-px bg-[#b51232]/30 mb-3" />
                  <p className="font-script text-xl text-neutral-700 mb-5">
                    {activeSpread!.subtitle}
                  </p>

                  {/* Dish List with Dotted Leaders */}
                  <div className="space-y-4">
                    {activeSpread!.items.map((item) => (
                      <div key={item.name}>
                        <div className="flex items-baseline gap-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-sm border shrink-0 translate-y-[-1px] flex items-center justify-center ${
                              item.veg ? 'border-emerald-600' : 'border-rose-700'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.veg ? 'bg-emerald-600' : 'bg-rose-700'
                              }`}
                            />
                          </span>
                          <span className="font-anton text-lg text-[#b51232] shrink-0">
                            {item.name}
                          </span>
                          <span className="flex-1 border-b border-dotted border-neutral-400 mx-1" />
                          <span className="font-bold text-sm text-[#e0522b] shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-500 pl-4">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-neutral-300/60 text-[10px] text-neutral-500">
                  <span>● Veg &nbsp; ● Non-veg · ₹, taxes extra</span>
                  <span className="font-mono font-bold">
                    {String(spreadPos * 2 + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chapter Chips Bar */}
        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
          <button
            onClick={goPrev}
            disabled={spreadPos === 0}
            className="w-9 h-9 rounded-full bg-[#b51232] text-white disabled:opacity-35 flex items-center justify-center cursor-pointer"
            aria-label="Previous chapter"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 bg-white shadow-sm">
            <button
              onClick={() => setSpreadPos(0)}
              className={`px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase cursor-pointer transition ${
                spreadPos === 0
                  ? 'bg-[#f7c927] text-[#3a170a]'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              COVER
            </button>
            {BOOK_SPREADS.map((sp, i) => (
              <button
                key={sp.id}
                onClick={() => setSpreadPos(i + 1)}
                className={`px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase cursor-pointer transition ${
                  spreadPos === i + 1
                    ? 'bg-[#f7c927] text-[#3a170a]'
                    : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {sp.chip}
              </button>
            ))}
          </div>

          <button
            onClick={goNext}
            disabled={spreadPos === totalViews - 1}
            className="w-9 h-9 rounded-full bg-[#b51232] text-white disabled:opacity-35 flex items-center justify-center cursor-pointer"
            aria-label="Next chapter"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
