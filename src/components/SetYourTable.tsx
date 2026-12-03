import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { ALL_DISHES, Dish } from '../data/restaurantData';

const TABS: Dish['category'][] = [
  'To start',
  'From the wok',
  'From the roast',
  'Noodles & rice',
  'Something sweet',
];

export interface TableOrderItem {
  dish: Dish;
  qty: number;
}

interface SetYourTableProps {
  order: Record<string, number>;
  onAdd: (dish: Dish) => void;
  onRemove: (dishId: string) => void;
  onClear: () => void;
  onOrderWithBooking: () => void;
}

export const SetYourTable: React.FC<SetYourTableProps> = ({
  order,
  onAdd,
  onRemove,
  onClear,
  onOrderWithBooking,
}) => {
  const [activeTab, setActiveTab] = useState<Dish['category']>('To start');

  const filteredDishes = ALL_DISHES.filter((d) => d.category === activeTab);

  const orderedDishes = ALL_DISHES.filter((d) => (order[d.id] || 0) > 0);
  const totalItems = orderedDishes.reduce((sum, d) => sum + order[d.id], 0);
  const totalPrice = orderedDishes.reduce((sum, d) => sum + d.price * order[d.id], 0);

  return (
    <section id="set-table" className="relative bg-white py-16 sm:py-24 px-4 sm:px-8 border-b border-neutral-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Round Table */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center lg:sticky lg:top-24">
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full linen-bg border-[12px] border-[#52301a] shadow-[0_24px_60px_rgba(40,20,10,0.18)] flex items-center justify-center">
            {orderedDishes.length === 0 ? (
              <div className="text-center px-8">
                <p className="font-anton text-2xl text-[#52301a]/40 uppercase tracking-wide">
                  TAP + TO SET YOUR TABLE
                </p>
              </div>
            ) : (
              orderedDishes.slice(0, 8).map((dish, idx) => {
                const count = order[dish.id];
                const angle = (idx / Math.min(orderedDishes.length, 8)) * 2 * Math.PI - Math.PI / 2;
                const radius = orderedDishes.length === 1 ? 0 : 108;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                return (
                  <div
                    key={dish.id}
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                    }}
                    className="animate-dish-drop absolute w-24 h-24 sm:w-28 sm:h-28"
                  >
                    <div className="w-full h-full rounded-full overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.3)] ring-2 ring-white">
                      <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                    </div>
                    {count > 1 && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-neutral-900 text-white text-[10px] font-extrabold shadow">
                        × {count}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Middle: Category Tabs + Dish List */}
        <div className="lg:col-span-4">
          <h2 className="font-anton text-4xl sm:text-5xl text-[#b51232] uppercase leading-[0.95] mb-5">
            SET YOUR OWN
            <br />
            TABLE
          </h2>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {TABS.map((tab) => {
              const isSelected = tab === activeTab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-extrabold tracking-[0.08em] uppercase transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#b51232] text-white shadow-sm'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Dish Rows */}
          <div className="divide-y divide-neutral-200">
            {filteredDishes.map((dish) => {
              const qty = order[dish.id] || 0;
              return (
                <div key={dish.id} className="py-4 flex items-center gap-3.5">
                  <div className="relative w-14 h-14 shrink-0">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-14 h-14 rounded-full object-cover shadow-sm border border-neutral-200"
                    />
                    {qty > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#b51232] text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                        {qty}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-anton text-lg text-[#b51232] uppercase truncate">
                        {dish.name}
                      </h3>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          dish.veg ? 'bg-emerald-500' : 'bg-rose-600'
                        }`}
                      />
                    </div>
                    <p className="text-xs text-neutral-500 line-clamp-2">{dish.description}</p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-anton text-xl text-neutral-900">₹{dish.price}</span>
                    <button
                      onClick={() => onAdd(dish)}
                      className="w-9 h-9 rounded-full border border-neutral-300 hover:border-[#b51232] hover:bg-[#b51232] hover:text-white flex items-center justify-center transition cursor-pointer"
                      aria-label={`Add ${dish.name}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Ticket */}
        <div className="lg:col-span-3 lg:sticky lg:top-24">
          <div className="rounded-t-2xl overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.12)] bg-[#fbf6ed]">
            {/* Crimson Header */}
            <div className="bg-gradient-to-br from-[#8c0c25] to-[#b51232] p-5 text-white">
              <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-white/75 mb-1">
                <span>— {totalItems} ITEMS</span>
                {totalItems > 0 && (
                  <button
                    onClick={onClear}
                    className="hover:text-[#f7c927] underline underline-offset-2 cursor-pointer"
                  >
                    CLEAR TABLE
                  </button>
                )}
              </div>
              <h3 className="font-anton text-3xl uppercase tracking-wide">YOUR TABLE</h3>
            </div>

            {/* Line Items */}
            <div className="p-5 space-y-3 min-h-[160px] max-h-[300px] overflow-y-auto">
              {orderedDishes.length === 0 ? (
                <p className="text-xs text-neutral-400 text-center py-8">
                  Your table is empty. Add dishes from the list to build your pre-order.
                </p>
              ) : (
                orderedDishes.map((dish) => {
                  const qty = order[dish.id];
                  return (
                    <div key={dish.id} className="flex items-center justify-between gap-2 text-sm">
                      <span className="text-neutral-700 font-medium truncate">
                        {qty > 1 ? `${qty} × ` : ''}
                        {dish.name}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-neutral-900">
                          ₹{(dish.price * qty).toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => onRemove(dish.id)}
                          className="w-6 h-6 rounded-full border border-neutral-300 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 cursor-pointer"
                          aria-label={`Remove ${dish.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Total & CTA */}
            <div className="px-5 pt-3 pb-6 border-t border-dashed border-neutral-300">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-xs font-extrabold tracking-[0.18em] text-neutral-500 uppercase">
                  TOTAL
                </span>
                <span className="font-anton text-4xl text-[#b51232]">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                onClick={onOrderWithBooking}
                disabled={totalItems === 0}
                className="w-full py-3 px-4 rounded-full bg-[#f7c927] hover:bg-[#ffd84a] disabled:opacity-45 disabled:cursor-not-allowed text-[#3a170a] text-xs font-extrabold tracking-[0.1em] uppercase flex items-center justify-between shadow-sm transition cursor-pointer"
              >
                <span>ORDER WITH MY BOOKING</span>
                <span className="w-6 h-6 rounded-full bg-[#b51232] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
          {/* Serrated bottom */}
          <div className="h-3 w-full ticket-scallop bg-transparent" />
        </div>
      </div>
    </section>
  );
};
