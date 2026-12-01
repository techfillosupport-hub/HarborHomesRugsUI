import React from 'react';
import { MOCK_ROOM_CATEGORIES } from '../data/rugs';

interface RoomCategoriesProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const RoomCategories: React.FC<RoomCategoriesProps> = ({
  activeCategory,
  onSelectCategory
}) => {
  return (
    <section className="py-16 bg-[#faf8f5] border-b border-[#ebdcd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#996535] font-semibold">
            Tailored To Your Home
          </span>
          <h2 className="text-3xl font-serif text-[#24211e] font-light mt-1">
            Shop By Room
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {MOCK_ROOM_CATEGORIES.map((room) => {
            const isSelected = activeCategory === room.key;
            return (
              <button
                key={room.key}
                onClick={() => onSelectCategory(isSelected ? 'All' : room.key)}
                className={`group relative aspect-[3/4] rounded-sm overflow-hidden text-left border transition-all duration-300 ${
                  isSelected
                    ? 'border-[#996535] ring-2 ring-[#996535]/30 shadow-md'
                    : 'border-[#ede5dc] hover:border-[#b89574]'
                }`}
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] text-[#e3c7a3] font-light block">
                    {room.count}
                  </span>
                  <span className="text-sm font-serif font-medium text-white block">
                    {room.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

