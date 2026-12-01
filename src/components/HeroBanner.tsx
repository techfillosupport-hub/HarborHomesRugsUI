'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Award, Eye, Truck, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'oushak-heritage',
    badge: 'Comfort · Style · Timeless',
    title: 'Rugs That Make A Home.',
    subtitle: 'Heirloom Hand-Knotted Turkish Oushak carpets, vintage floral medallions, and pastel-washed wool area rugs. Directly from master weaving looms in India.',
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=2000&q=85',
    primaryCtaText: 'Shop Oushak Collection',
    primaryCtaHref: '#catalog',
    secondaryCtaText: 'Custom Sizes & Runners',
    secondaryCtaHref: '#custom-rugs'
  },
  {
    id: 'pastel-stone-wash',
    badge: 'Etsy Bestseller · Herbal Stone Wash',
    title: 'Sun-Drenched Pastel Heritage.',
    subtitle: 'Soft sage greens, muted terracotta, and blush pinks washed under open Rajasthan skies for an authentic heirloom patina that softens with every passing year.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85',
    primaryCtaText: 'Explore Pastel Edits',
    primaryCtaHref: '#collections',
    secondaryCtaText: 'Launch Room AR Preview',
    secondaryCtaHref: '#catalog'
  },
  {
    id: 'bespoke-architecture',
    badge: 'Tailored For Architects & Homes',
    title: 'Bespoke Dimensions, Woven To Order.',
    subtitle: 'Over 3,000 natural yarn hues and custom loom widths up to 30 ft seamless. Collaborating with residential homeowners and boutique hospitality globally.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
    primaryCtaText: 'Design Your Custom Rug',
    primaryCtaHref: '#custom-rugs',
    secondaryCtaText: 'View Size Blueprints',
    secondaryCtaHref: '#size-guide'
  }
];

export const HeroBanner: React.FC<{ onOpenVisualizer?: () => void }> = ({ onOpenVisualizer }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="relative overflow-hidden bg-[#1b1815] text-[#fcf9f5] min-h-[600px] lg:min-h-[660px] flex items-center">
      {/* Background Slides with smooth crossfade */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover object-center opacity-45 transition-transform duration-[7000ms] ease-out ${
              idx === activeSlide ? 'scale-105' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141210] via-[#1a1715]/85 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
        <div className="max-w-2xl" key={current.id}>
          {/* Subtitle badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3a332c]/80 border border-[#6b5e52]/50 text-[#d8a868] text-xs uppercase tracking-[0.25em] font-medium mb-6 animate-slide-up">
            <Sparkles className="w-3.5 h-3.5 text-[#d8a868]" />
            {current.badge}
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light leading-[1.15] tracking-tight text-[#fcf9f5] mb-6 animate-slide-up">
            {current.title}
          </h1>

          {/* Descriptive text */}
          <p className="text-base sm:text-lg text-[#ded3c5] font-light leading-relaxed mb-10 max-w-xl animate-slide-up">
            {current.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href={current.primaryCtaHref}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-lg hover:shadow-[#996535]/30 group"
            >
              <span>{current.primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            {current.secondaryCtaText === 'Launch Room AR Preview' && onOpenVisualizer ? (
              <button
                onClick={onOpenVisualizer}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-[#b8a490]/50 hover:border-white text-[#fcf9f5] text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 backdrop-blur-sm"
              >
                <Eye className="w-4 h-4 text-[#d8a868]" />
                <span>{current.secondaryCtaText}</span>
              </button>
            ) : (
              <Link
                href={current.secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-[#b8a490]/50 hover:border-white text-[#fcf9f5] text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 backdrop-blur-sm"
              >
                <Eye className="w-4 h-4 text-[#d8a868]" />
                <span>{current.secondaryCtaText}</span>
              </Link>
            )}
          </div>

          {/* Trust Highlights */}
          <div className="mt-14 pt-8 border-t border-[#4a4239]/60 grid grid-cols-3 gap-6 text-left">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#d8a868] tracking-wider uppercase mb-1">
                <ShieldCheck className="w-4 h-4 text-[#d8a868]" />
                100% Hand-Knotted
              </div>
              <p className="text-[12px] text-[#b8a896] leading-snug">
                Pure highland spun wool on cotton warp
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#d8a868] tracking-wider uppercase mb-1">
                <Award className="w-4 h-4 text-[#d8a868]" />
                5-Star Rated Shop
              </div>
              <p className="text-[12px] text-[#b8a896] leading-snug">
                Top rated on Etsy for quality & craftsmanship
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#d8a868] tracking-wider uppercase mb-1">
                <Truck className="w-4 h-4 text-[#d8a868]" />
                Worldwide Express
              </div>
              <p className="text-[12px] text-[#b8a896] leading-snug">
                Free shipping across India & global DHL/FedEx
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-6 right-6 sm:right-10 z-20 flex items-center gap-3">
        <button
          onClick={() => setActiveSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          className="p-2 rounded-full bg-black/40 hover:bg-[#996535] border border-white/20 text-white transition backdrop-blur-md"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-8 bg-[#d8a868]' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length)}
          className="p-2 rounded-full bg-black/40 hover:bg-[#996535] border border-white/20 text-white transition backdrop-blur-md"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
