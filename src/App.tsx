import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroTable } from './components/HeroTable';
import { SetYourTable } from './components/SetYourTable';
import { KitchenCombos } from './components/KitchenCombos';
import { DiningStrips } from './components/DiningStrips';
import { CocktailReel } from './components/CocktailReel';
import { OfferSlider } from './components/OfferSlider';
import { MenuBook } from './components/MenuBook';
import { FireAndSteam } from './components/FireAndSteam';
import { EveryNightMood } from './components/EveryNightMood';
import { BookingSection } from './components/BookingSection';
import { ScrollReveal } from './components/ScrollReveal';
import { Dish, SEAT_ZONES } from './data/restaurantData';
import { X } from 'lucide-react';

export function App() {
  const [order, setOrder] = useState<Record<string, number>>({
    xlb: 2,
    kungpao: 1,
  });
  const [selectedZoneId, setSelectedZoneId] = useState('terrace');
  const [show3DModal, setShow3DModal] = useState(false);

  const handleAddDish = (dish: Dish) => {
    setOrder((prev) => ({
      ...prev,
      [dish.id]: (prev[dish.id] || 0) + 1,
    }));
  };

  const handleRemoveDish = (dishId: string) => {
    setOrder((prev) => {
      const next = { ...prev };
      if ((next[dishId] || 0) <= 1) {
        delete next[dishId];
      } else {
        next[dishId] -= 1;
      }
      return next;
    });
  };

  const handleClearTable = () => setOrder({});

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar onOpen3D={() => setShow3DModal(true)} />

      <main>
        <HeroTable onAddToTable={handleAddDish} />
        <ScrollReveal>
          <SetYourTable
            order={order}
            onAdd={handleAddDish}
            onRemove={handleRemoveDish}
            onClear={handleClearTable}
            onOrderWithBooking={scrollToBooking}
          />
        </ScrollReveal>
        <KitchenCombos />
        <ScrollReveal>
          <DiningStrips />
        </ScrollReveal>
        <CocktailReel />
        <ScrollReveal>
          <OfferSlider />
        </ScrollReveal>
        <ScrollReveal>
          <MenuBook />
        </ScrollReveal>
        <ScrollReveal>
          <FireAndSteam onOpen3D={() => setShow3DModal(true)} />
        </ScrollReveal>
        <ScrollReveal>
          <EveryNightMood />
        </ScrollReveal>
        <ScrollReveal>
          <BookingSection
            order={order}
            onOpen3D={() => setShow3DModal(true)}
            selectedZoneId={selectedZoneId}
            onSelectZone={setSelectedZoneId}
          />
        </ScrollReveal>
      </main>

      {/* Interactive 3D Venue Seat Picker Modal */}
      {show3DModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShow3DModal(false)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl bg-[#1e0b05] border border-[#f7c927]/35 p-6 sm:p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShow3DModal(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              aria-label="Close 3D view"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#f7c927] uppercase mb-1">
              INTERACTIVE VENUE MAP
            </p>
            <h3 className="font-anton text-3xl sm:text-4xl uppercase mb-2">
              PICK YOUR SEAT IN 3D
            </h3>
            <p className="text-xs text-white/70 mb-6">
              Select a zone below to preview and lock it into your reservation ticket.
            </p>

            {/* Isometric 3D Floorplan */}
            <div className="book-perspective py-4">
              <div
                className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-gradient-to-br from-[#3a170a] to-[#260e06] border border-white/10 shadow-inner"
                style={{ transform: 'rotateX(14deg)' }}
              >
                {SEAT_ZONES.map((zone) => {
                  const isSelected = zone.id === selectedZoneId;
                  return (
                    <button
                      key={zone.id}
                      onClick={() => {
                        setSelectedZoneId(zone.id);
                        setShow3DModal(false);
                        scrollToBooking();
                      }}
                      className={`group relative rounded-xl overflow-hidden border-2 text-left transition cursor-pointer ${
                        isSelected
                          ? 'border-[#f7c927] shadow-[0_0_24px_rgba(247,201,39,0.4)]'
                          : 'border-white/15 hover:border-white/40'
                      }`}
                    >
                      <img
                        src={zone.image}
                        alt={zone.name}
                        className="w-full h-28 sm:h-36 object-cover brightness-75 group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-[10px] font-bold tracking-widest text-[#f7c927] uppercase">
                          {zone.capacity}
                        </span>
                        <p className="font-anton text-xl uppercase text-white">{zone.name}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
