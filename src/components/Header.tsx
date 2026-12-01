'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, Sparkles, MapPin, Phone, Eye } from 'lucide-react';
import { useStore, CurrencyCode } from '../context/StoreContext';

interface HeaderProps {
  onSearchClick?: () => void;
  onCartClick?: () => void;
  onWishlistClick?: () => void;
  onOpenVisualizer?: () => void;
  onFilterCategory?: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearchClick,
  onCartClick,
  onWishlistClick,
  onOpenVisualizer,
  onFilterCategory
}) => {
  const { currency, setCurrency, wishlistIds, totalCartCount } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const categories = [
    { label: 'All Rugs', value: 'All' },
    { label: 'Living Room', value: 'Living Room' },
    { label: 'Bedroom', value: 'Bedroom' },
    { label: 'Dining Room', value: 'Dining Room' },
    { label: 'Hallways & Runners', value: 'Hallway & Runners' },
    { label: 'Royal Silk', value: 'Luxury Silk' },
  ];

  const currencies: { code: CurrencyCode; label: string }[] = [
    { code: 'INR', label: 'INR (₹)' },
    { code: 'USD', label: 'USD ($)' },
    { code: 'EUR', label: 'EUR (€)' },
    { code: 'GBP', label: 'GBP (£)' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#e7ded4] transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-[#24211e] text-[#e8ded1] text-xs py-2 px-4 font-light tracking-widest text-center flex items-center justify-between">
        <div className="hidden md:flex items-center gap-4 text-[11px] text-[#c2b29f]">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#d8a868]" />
            Experience Stores: Mumbai · Delhi · Jaipur · Bangalore
          </span>
        </div>
        <div className="mx-auto flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#d8a868] animate-pulse" />
          <span>Complimentary White Glove Delivery & In-Home Rug Trials Across India</span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[11px] text-[#c2b29f]">
          {/* Currency Switcher */}
          <div className="flex items-center gap-1 text-[11px] bg-[#332e2a] px-2 py-0.5 rounded border border-[#4d453e]">
            <span className="text-[#d8a868]">Currency:</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent text-white focus:outline-none cursor-pointer"
            >
              {currencies.map(c => (
                <option key={c.code} value={c.code} className="bg-[#24211e] text-white">
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <span className="flex items-center gap-1 cursor-pointer hover:text-white transition">
            <Phone className="w-3 h-3 text-[#d8a868]" />
            +91 141 398 7000
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#24211e] hover:text-[#b47b44] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Luxury Brand Logo */}
          <div className="flex-1 lg:flex-initial text-center lg:text-left">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <img
                src="/images/logo/logo-horizontal.png"
                alt="HarborHomeRugs"
                className="h-12 sm:h-14 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-medium tracking-wider uppercase text-[#38332e]">
            {/* Rugs Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown('rugs')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 py-6 hover:text-[#996535] transition">
                <span>Rugs & Carpets</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform" />
              </button>
              {activeDropdown === 'rugs' && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl border border-[#ede5db] py-3 rounded-b-md z-50">
                  <div className="px-4 py-2 text-[11px] font-semibold tracking-wider text-[#996535] border-b border-[#f3ece3]">
                    SHOP BY SPACE
                  </div>
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => {
                        onFilterCategory?.(cat.value);
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs text-[#4a423a] hover:bg-[#faf6f0] hover:text-[#996535] transition flex items-center justify-between"
                    >
                      {cat.label}
                      <span className="text-[10px] text-stone-400">→</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="#collections" className="hover:text-[#996535] transition py-6">
              Oushak Rugs
            </Link>
            <Link href="#collections" className="hover:text-[#996535] transition py-6 flex items-center gap-1">
              <span>Pastel Wash</span>
              <span className="text-[9px] bg-[#f4ebe1] text-[#996535] px-1.5 py-0.5 rounded uppercase font-semibold">Bestseller</span>
            </Link>
            
            {/* Visualizer Trigger in Header */}
            <button
              onClick={onOpenVisualizer}
              className="py-6 hover:text-[#996535] transition flex items-center gap-1.5 text-[#996535] font-semibold"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Room AR Preview</span>
            </button>

            <Link href="#craftsmanship" className="hover:text-[#996535] transition py-6">
              180-Day Craft
            </Link>
            <Link href="#custom-rugs" className="hover:text-[#996535] transition py-6">
              Custom Sizes
            </Link>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-5 text-[#24211e]">
            <button
              onClick={onSearchClick}
              className="p-1.5 hover:text-[#996535] transition rounded-full hover:bg-[#ede5db]/40"
              title="Search rugs"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            <button
              onClick={onWishlistClick}
              className="relative p-1.5 hover:text-[#996535] transition rounded-full hover:bg-[#ede5db]/40"
              title="Saved Favorites"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#996535] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-medium">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              onClick={onCartClick}
              className="relative p-1.5 hover:text-[#996535] transition rounded-full hover:bg-[#ede5db]/40"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#24211e] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-medium">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#ede5db] px-4 pt-4 pb-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#f0e7dc]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#996535]">Explore Rugs</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="text-xs p-1 bg-[#faf7f2] border border-[#ded5cb] rounded text-[#24211e]"
            >
              {currencies.map(c => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm text-[#4a423a]">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  onFilterCategory?.(cat.value);
                  setMobileMenuOpen(false);
                }}
                className="text-left py-2 px-3 bg-[#faf6f0] rounded text-xs font-medium hover:bg-[#ede3d5]"
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="border-t border-[#f0e7dc] pt-3 flex flex-col space-y-2 text-sm text-[#24211e]">
            <button
              onClick={() => {
                onOpenVisualizer?.();
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 text-[#996535] font-semibold flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>Room AR Visualizer</span>
            </button>
            <Link href="#collections" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Curated Collections
            </Link>
            <Link href="#craftsmanship" onClick={() => setMobileMenuOpen(false)} className="py-1">
              180-Day Craft Process
            </Link>
            <Link href="#artisans" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Artisan Heritage & Looms
            </Link>
            <Link href="#custom-rugs" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Custom Rugs for Designers (.NET API Ready)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
