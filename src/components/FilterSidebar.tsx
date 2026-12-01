'use client';

import React from 'react';
import { FilterState } from '../types/rug';
import { Search, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

interface FilterSidebarProps {
  filter: FilterState;
  onChange: (updated: FilterState) => void;
  onReset: () => void;
  totalCount: number;
}

const COLOR_SWATCHES = [
  { name: 'Sage', hex: '#8b9d83' },
  { name: 'Terracotta', hex: '#b85c43' },
  { name: 'Pink', hex: '#d9a1a0' },
  { name: 'Blue', hex: '#2f4562' },
  { name: 'Gold', hex: '#c89b52' },
  { name: 'Ivory', hex: '#f0e6d6' },
  { name: 'Charcoal', hex: '#44403c' },
];

const SIZE_PILLS = ["5' x 8'", "6' x 9'", "8' x 10'", "9' x 12'", "10' x 14'", 'Runner'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filter,
  onChange,
  onReset,
  totalCount
}) => {
  const weaveTypes = ['Hand-Knotted', 'Hand-Tufted', 'Flatweave'];
  const styles = ['Traditional', 'Transitional', 'Modern', 'Bohemian'];

  const toggleArrayItem = (key: 'weaveType' | 'style' | 'color' | 'size', val: string) => {
    const list = filter[key] || [];
    const exists = list.includes(val);
    const updated = exists ? list.filter(item => item !== val) : [...list, val];
    onChange({ ...filter, [key]: updated });
  };

  const setPriceBracket = (min: number, max: number) => {
    onChange({ ...filter, minPrice: min, maxPrice: max });
  };

  return (
    <aside className="w-full lg:w-72 bg-white p-5 rounded-sm border border-[#e8ded3] shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#f0e7dc]">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#24211e]">
          <SlidersHorizontal className="w-4 h-4 text-[#996535]" />
          <span>Filters ({totalCount} Rugs)</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-[#996535] hover:underline flex items-center gap-1 font-medium"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Search Input */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2">
          Search Designs
        </label>
        <div className="relative">
          <input
            type="text"
            value={filter.searchQuery}
            onChange={(e) => onChange({ ...filter, searchQuery: e.target.value })}
            placeholder="e.g. Oushak, Silk, Runner..."
            className="w-full text-xs pl-8 pr-3 py-2 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Ready to Ship Toggle */}
      <div>
        <label className="flex items-center justify-between p-2.5 bg-[#fbf8f4] border border-[#ede3d8] rounded cursor-pointer hover:border-[#b89574] transition">
          <span className="text-xs font-medium text-[#24211e]">Ready to Ship Only</span>
          <input
            type="checkbox"
            checked={filter.readyToShipOnly}
            onChange={(e) => onChange({ ...filter, readyToShipOnly: e.target.checked })}
            className="w-4 h-4 accent-[#996535] rounded"
          />
        </label>
      </div>

      {/* Visual Color Palette Swatches */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2.5">
          Color Moods
        </h4>
        <div className="flex flex-wrap gap-2">
          {COLOR_SWATCHES.map((swatch) => {
            const active = filter.color.includes(swatch.name);
            return (
              <button
                key={swatch.name}
                onClick={() => toggleArrayItem('color', swatch.name)}
                title={swatch.name}
                className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-transform hover:scale-110 ${
                  active ? 'border-[#996535] ring-2 ring-[#996535]/30 scale-110' : 'border-stone-200'
                }`}
                style={{ backgroundColor: swatch.hex }}
              >
                {active && (
                  <Check className={`w-3.5 h-3.5 ${swatch.name === 'Ivory' ? 'text-stone-800' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Dimensions */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2.5">
          Rug Size (Feet)
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_PILLS.map((sz) => {
            const active = filter.size.includes(sz);
            return (
              <button
                key={sz}
                onClick={() => toggleArrayItem('size', sz)}
                className={`px-2.5 py-1 text-[11px] rounded border transition ${
                  active
                    ? 'bg-[#24211e] border-[#24211e] text-white font-medium'
                    : 'bg-[#faf7f2] border-[#ded5cb] text-stone-700 hover:border-[#996535]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Weave Type */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2.5">
          Weaving Technique
        </h4>
        <div className="space-y-1.5">
          {weaveTypes.map((type) => {
            const checked = filter.weaveType.includes(type);
            return (
              <label
                key={type}
                className="flex items-center text-xs text-[#38332e] cursor-pointer hover:text-[#996535]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleArrayItem('weaveType', type)}
                  className="w-3.5 h-3.5 mr-2 accent-[#996535] rounded"
                />
                <span>{type}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Style */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2.5">
          Aesthetic Style
        </h4>
        <div className="space-y-1.5">
          {styles.map((style) => {
            const checked = filter.style.includes(style);
            return (
              <label
                key={style}
                className="flex items-center text-xs text-[#38332e] cursor-pointer hover:text-[#996535]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleArrayItem('style', style)}
                  className="w-3.5 h-3.5 mr-2 accent-[#996535] rounded"
                />
                <span>{style}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Presets */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2.5">
          Budget Tier (Base INR)
        </h4>
        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <button
            onClick={() => setPriceBracket(0, 500000)}
            className={`p-1.5 rounded border text-center transition ${
              filter.minPrice === 0 && filter.maxPrice === 500000
                ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                : 'border-[#ded5cb] text-stone-600'
            }`}
          >
            All Prices
          </button>
          <button
            onClick={() => setPriceBracket(0, 40000)}
            className={`p-1.5 rounded border text-center transition ${
              filter.maxPrice === 40000
                ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                : 'border-[#ded5cb] text-stone-600'
            }`}
          >
            Under ₹40k
          </button>
          <button
            onClick={() => setPriceBracket(40000, 100000)}
            className={`p-1.5 rounded border text-center transition ${
              filter.minPrice === 40000 && filter.maxPrice === 100000
                ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                : 'border-[#ded5cb] text-stone-600'
            }`}
          >
            ₹40k – ₹1L
          </button>
          <button
            onClick={() => setPriceBracket(100000, 500000)}
            className={`p-1.5 rounded border text-center transition ${
              filter.minPrice === 100000
                ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                : 'border-[#ded5cb] text-stone-600'
            }`}
          >
            Above ₹1L
          </button>
        </div>
      </div>

      {/* Sort By Dropdown */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2">
          Sort By
        </label>
        <select
          value={filter.sortBy}
          onChange={(e) => onChange({ ...filter, sortBy: e.target.value as any })}
          className="w-full text-xs p-2 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
        >
          <option value="featured">Featured & Curated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated & Verified</option>
          <option value="newest">New Arrivals</option>
        </select>
      </div>
    </aside>
  );
};
