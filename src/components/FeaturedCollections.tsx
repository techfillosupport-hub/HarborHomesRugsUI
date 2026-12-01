import React from 'react';
import Link from 'next/link';
import { MOCK_COLLECTIONS } from '../data/rugs';
import { ArrowUpRight } from 'lucide-react';

interface FeaturedCollectionsProps {
  onSelectCollection?: (name: string) => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({ onSelectCollection }) => {
  return (
    <section id="collections" className="py-20 bg-[#f7f3ee] border-b border-[#ebdcd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#996535] font-semibold">
              Curated Edits
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#24211e] font-light mt-1">
              Signature Collections
            </h2>
          </div>
          <p className="text-sm text-[#706458] max-w-md mt-3 md:mt-0 font-light">
            From spontaneous rural weaver expressions to opulent royal palace revivals, 
            each collection represents a distinctive artistic philosophy.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              onClick={() => onSelectCollection?.(col.name)}
              className="group cursor-pointer bg-white rounded-sm overflow-hidden border border-[#ede3d8] hover:border-[#b89574] transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#ebe4db]">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4 text-[#996535]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#e3c7a3] font-medium block">
                    {col.tagline}
                  </span>
                  <h3 className="text-lg font-serif font-normal text-white mt-0.5">
                    {col.name}
                  </h3>
                </div>
              </div>

              <div className="p-4 bg-white flex items-center justify-between">
                <span className="text-xs text-[#7d7062] font-light line-clamp-1">
                  {col.description}
                </span>
                <span className="text-[11px] font-semibold text-[#996535] ml-2 whitespace-nowrap">
                  View →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

