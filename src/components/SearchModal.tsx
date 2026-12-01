'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Star } from 'lucide-react';
import { Rug } from '../types/rug';
import { MOCK_RUGS } from '../data/rugs';
import { useStore } from '../context/StoreContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRug: (rug: Rug) => void;
  onSearchTag: (term: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectRug,
  onSearchTag
}) => {
  const { formatPrice } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const quickTags = ['Oushak', 'Sage Green', 'Blush Pink', 'Terracotta', 'Runner', 'Living Room', 'Silk', '8x10'];

  const results = searchTerm.trim() === ''
    ? []
    : MOCK_RUGS.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.collection.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.colors.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()))
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-sm shadow-2xl border border-[#ede5db] overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-[#ede5db] flex items-center gap-3 bg-[#faf7f2]">
          <Search className="w-5 h-5 text-[#996535] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by pattern, color, weave (e.g. Oushak, Sage, Runner)..."
            className="w-full bg-transparent text-sm text-[#24211e] placeholder-stone-400 focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200/60 text-stone-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Search Tags */}
        <div className="px-5 py-3 bg-[#fdfbf7] border-b border-[#f3ede4] flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-stone-400 shrink-0">Popular:</span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSearchTerm(tag);
                onSearchTag(tag);
              }}
              className="px-2.5 py-1 bg-white border border-[#ded5cb] rounded-full text-stone-700 hover:border-[#996535] hover:text-[#996535] whitespace-nowrap transition"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-2">
          {searchTerm.trim() !== '' && results.length === 0 ? (
            <div className="py-8 text-center text-xs text-stone-500">
              No rugs matching "{searchTerm}". Try "Oushak", "Wool", or "Sage".
            </div>
          ) : results.length > 0 ? (
            results.map((rug) => (
              <div
                key={rug.id}
                onClick={() => {
                  onSelectRug(rug);
                  onClose();
                }}
                className="flex items-center gap-4 p-2.5 hover:bg-[#faf7f2] rounded border border-transparent hover:border-[#ede3d8] cursor-pointer transition"
              >
                <img
                  src={rug.images[0]}
                  alt={rug.name}
                  className="w-14 h-16 object-cover rounded bg-stone-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#996535] font-semibold uppercase tracking-wider">
                      {rug.weaveType}
                    </span>
                    <span className="flex items-center text-[10px] text-stone-500">
                      <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400 mr-0.5" />
                      {rug.rating}
                    </span>
                  </div>
                  <h4 className="text-xs font-serif font-medium text-[#24211e] truncate">
                    {rug.name}
                  </h4>
                  <p className="text-[11px] text-stone-500 truncate">
                    {rug.material}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-semibold text-[#24211e] block">
                    {formatPrice(rug.sizes[0].price)}
                  </span>
                  <span className="text-[10px] text-stone-400">
                    From {rug.sizes[0].sizeLabel}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-6 text-center text-xs text-stone-400">
              Type keywords above or click a popular tag to discover our handmade collections.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

