import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Check, Minus, Plus, Users } from 'lucide-react';
import { ALL_DISHES, BRAND, SEAT_ZONES } from '../data/restaurantData';

interface BookingSectionProps {
  order: Record<string, number>;
  onOpen3D: () => void;
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
}

const TIME_SLOTS = ['12:30 PM', '2:00 PM', '6:00 PM', '7:30 PM', '9:00 PM', '10:30 PM'];

export const BookingSection: React.FC<BookingSectionProps> = ({
  order,
  onOpen3D,
  selectedZoneId,
  onSelectZone,
}) => {
  const days = useMemo(() => {
    const list: { label: string; sub: string; iso: string; closed: boolean }[] = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const closed = BRAND.openHours.closedDays.includes(d.getDay());
      list.push({
        label: i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' }),
        sub: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        iso: d.toISOString().slice(0, 10),
        closed,
      });
    }
    return list;
  }, []);

  const firstOpenDay = days.find((d) => !d.closed)?.iso || days[0].iso;
  const [selectedDay, setSelectedDay] = useState(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState('7:30 PM');
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const orderedDishes = ALL_DISHES.filter((d) => (order[d.id] || 0) > 0);
  const preOrderTotal = orderedDishes.reduce((s, d) => s + d.price * order[d.id], 0);
  const preOrderCount = orderedDishes.reduce((s, d) => s + order[d.id], 0);

  const activeZone = SEAT_ZONES.find((z) => z.id === selectedZoneId) || SEAT_ZONES[1];
  const activeDayObj = days.find((d) => d.iso === selectedDay) || days[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="booking" className="bg-neutral-50 py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-white shadow-[0_26px_80px_rgba(0,0,0,0.1)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-neutral-100">
        {/* Left: Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 p-6 sm:p-10 space-y-6">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#b51232] uppercase mb-1">
              RESERVATIONS
            </p>
            <h2 className="font-anton text-4xl sm:text-5xl text-neutral-900 uppercase">
              BOOK A TABLE.
            </h2>
          </div>

          {preOrderCount > 0 && (
            <div className="rounded-xl bg-[#fbf6ed] border border-[#f7c927] px-4 py-3 flex items-center justify-between text-xs">
              <span className="font-bold text-[#3a170a]">
                Pre-order attached · {preOrderCount} items
              </span>
              <span className="font-anton text-lg text-[#b51232]">
                ₹{preOrderTotal.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Date Chips */}
          <div>
            <label className="text-[11px] font-extrabold tracking-[0.16em] text-neutral-500 uppercase flex items-center gap-1.5 mb-2.5">
              <Calendar className="w-3.5 h-3.5 text-[#b51232]" />
              <span>Select Date</span>
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {days.map((d) => {
                const isSelected = selectedDay === d.iso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    disabled={d.closed}
                    onClick={() => {
                      setSelectedDay(d.iso);
                      setSubmitted(false);
                    }}
                    className={`py-2 px-1 rounded-xl border text-center transition cursor-pointer ${
                      d.closed
                        ? 'bg-neutral-100 text-neutral-300 border-neutral-100 cursor-not-allowed line-through'
                        : isSelected
                          ? 'bg-[#b51232] text-white border-[#b51232] shadow-sm'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#b51232]'
                    }`}
                  >
                    <span className="block text-[10px] font-bold uppercase">{d.label}</span>
                    <span className="block text-xs font-extrabold">{d.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Chips */}
          <div>
            <label className="text-[11px] font-extrabold tracking-[0.16em] text-neutral-500 uppercase block mb-2.5">
              Select Time
            </label>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedTime(slot);
                    setSubmitted(false);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                    selectedTime === slot
                      ? 'bg-[#3a170a] text-[#f7c927] border-[#3a170a]'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Seat Zones */}
          <div>
            <label className="text-[11px] font-extrabold tracking-[0.16em] text-neutral-500 uppercase block mb-2.5">
              Seat Zone
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SEAT_ZONES.map((z) => {
                const isSelected = z.id === selectedZoneId;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => {
                      onSelectZone(z.id);
                      setSubmitted(false);
                    }}
                    className={`rounded-xl overflow-hidden border-2 text-left transition cursor-pointer ${
                      isSelected ? 'border-[#b51232] shadow-md' : 'border-neutral-200 opacity-80'
                    }`}
                  >
                    <img src={z.image} alt={z.name} className="w-full h-16 object-cover" />
                    <div className="p-2 bg-white">
                      <p className="text-xs font-extrabold text-neutral-900 truncate">{z.name}</p>
                      <p className="text-[10px] text-neutral-400">{z.capacity}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guests + Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-4">
              <label className="text-[11px] font-extrabold tracking-[0.16em] text-neutral-500 uppercase flex items-center gap-1.5 mb-2">
                <Users className="w-3.5 h-3.5 text-[#b51232]" />
                <span>Guests</span>
              </label>
              <div className="flex items-center justify-between border border-neutral-200 rounded-xl px-3 py-2">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-anton text-xl">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-4">
              <label className="text-[11px] font-extrabold tracking-[0.16em] text-neutral-500 uppercase block mb-2">
                Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#b51232]"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="text-[11px] font-extrabold tracking-[0.16em] text-neutral-500 uppercase block mb-2">
                Phone
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98..."
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#b51232]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-6 py-3.5 rounded-full bg-[#b51232] hover:bg-[#900d27] text-white text-xs font-extrabold tracking-[0.14em] uppercase flex items-center gap-2 shadow-lg transition cursor-pointer"
            >
              <span>{submitted ? 'TABLE REQUESTED' : 'REQUEST MY TABLE'}</span>
              {submitted ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpen3D}
              className="px-5 py-3.5 rounded-full border border-neutral-300 hover:border-[#b51232] text-neutral-800 text-xs font-extrabold tracking-[0.14em] uppercase transition cursor-pointer"
            >
              BOOK IN 3D VIEW
            </button>
          </div>
        </form>

        {/* Right: Live Photo + Ticket Preview */}
        <div className="lg:col-span-5 relative min-h-[340px] bg-neutral-900 flex flex-col justify-end p-6 sm:p-8 text-white">
          <img
            src={activeZone.image}
            alt={activeZone.name}
            className="absolute inset-0 w-full h-full object-cover opacity-75 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

          <div className="relative z-10 rounded-2xl bg-[#fbf6ed] text-neutral-900 p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-neutral-300 pb-3 mb-3">
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#b51232] uppercase">
                  LIVE RESERVATION TICKET
                </p>
                <p className="font-anton text-2xl uppercase">RAJ COCKTAIL</p>
              </div>
              {submitted && (
                <span className="px-3 py-1 rounded border-2 border-emerald-600 text-emerald-700 font-anton text-sm uppercase -rotate-6">
                  REQUESTED ✓
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-y-2.5 text-xs">
              <div>
                <span className="text-neutral-400 block">Date</span>
                <span className="font-bold">
                  {activeDayObj.label}, {activeDayObj.sub}
                </span>
              </div>
              <div>
                <span className="text-neutral-400 block">Time</span>
                <span className="font-bold">{selectedTime}</span>
              </div>
              <div>
                <span className="text-neutral-400 block">Guests</span>
                <span className="font-bold">{guests} Guests</span>
              </div>
              <div>
                <span className="text-neutral-400 block">Seat Zone</span>
                <span className="font-bold">{activeZone.name}</span>
              </div>
            </div>

            {preOrderCount > 0 && (
              <div className="mt-3 pt-3 border-t border-dashed border-neutral-300 flex items-center justify-between text-xs">
                <span className="text-neutral-500">Pre-order ({preOrderCount} dishes)</span>
                <span className="font-anton text-xl text-[#b51232]">
                  ₹{preOrderTotal.toLocaleString('en-IN')}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-14 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p className="font-bold text-neutral-800">
          RAJ COCKTAIL — CHINESE KITCHEN &amp; COCKTAIL BAR BY THE SEA
        </p>
        <p>Open Tue–Sun · 12:00 PM – 11:30 PM · raj-coctail.vercel.app</p>
      </footer>
    </section>
  );
};
