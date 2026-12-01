'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  image: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Raw Wool & Silk Carding',
    subtitle: 'Hand-Selected Highland Fleece',
    description: 'Long-staple New Zealand and Indian sheep wool is hand-combed and hand-spun on traditional charkhas, preserving natural lanolin sheen and plush fiber bounce.',
    duration: 'Weeks 1 – 2',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80'
  },
  {
    step: '02',
    title: 'Botanical & Herbal Dyeing',
    subtitle: 'Living Earth Color Palette',
    description: 'Skeins are immersed in copper vats filled with madder root, pomegranate rind, indigo leaves, and marigold petals—creating gentle abrash tonal variations.',
    duration: 'Week 3',
    image: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=900&q=80'
  },
  {
    step: '03',
    title: 'Upright Loom Hand-Knotting',
    subtitle: 'Up to 250,000 Individual Knots',
    description: 'Master weavers tie every single knot by hand following a Talim (traditional weaving script). A single 8x10 heirloom carpet takes up to 4 months on the loom.',
    duration: 'Months 1 – 4',
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=80'
  },
  {
    step: '04',
    title: 'Herbal Stone Wash & Sun Curing',
    subtitle: 'Signature Vintage Patina',
    description: 'Upon leaving the loom, rugs are washed using soft river water and wooden paddles, then laid flat under the Rajasthan sun to unlock velvety softness.',
    duration: 'Week 18',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80'
  },
  {
    step: '05',
    title: 'Hand-Shearing & Quality Sign-off',
    subtitle: 'Precision Beveling & Inspection',
    description: 'Expert finishers carefully clip the pile surface using curved scissors, sculpt bevel borders, and attach the signed artisan certificate of authenticity.',
    duration: 'Final Week',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'
  }
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section className="py-24 bg-[#faf8f5] border-b border-[#ebdcd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#996535] font-semibold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              180 Days in the Making
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#24211e]">
              The Journey of a Hand-Knotted Rug
            </h2>
          </div>
          <p className="text-sm text-[#706458] max-w-md mt-3 md:mt-0 font-light">
            Every Harbor Homes piece passes through 180 skilled hands across rural artisan clusters before arriving at your doorstep.
          </p>
        </div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Step Selectors (Left) */}
          <div className="lg:col-span-6 space-y-3">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-5 rounded-sm border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? 'bg-white border-[#996535] shadow-md'
                      : 'bg-[#f4efe8]/60 border-[#e7ded4] hover:border-[#b89574] hover:bg-white'
                  }`}
                >
                  <span className={`text-xl font-serif font-light ${isActive ? 'text-[#996535]' : 'text-[#a39383]'}`}>
                    {item.step}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-base font-serif ${isActive ? 'text-[#24211e] font-medium' : 'text-[#4a423a]'}`}>
                        {item.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-wider text-[#996535] font-semibold">
                        {item.duration}
                      </span>
                    </div>
                    <p className={`text-xs mt-1 font-light leading-relaxed ${isActive ? 'text-[#594f45]' : 'text-[#8c7b6d] line-clamp-1'}`}>
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Visual Showcase (Right) */}
          <div className="lg:col-span-6">
            <div className="bg-white p-3 rounded-sm border border-[#e7ded4] shadow-lg relative overflow-hidden">
              <div className="aspect-[4/3] relative overflow-hidden rounded-sm bg-[#ebe4db]">
                <img
                  src={currentStep.image}
                  alt={currentStep.title}
                  className="w-full h-full object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#e3c7a3] font-medium block mb-1">
                    Stage {currentStep.step} · {currentStep.subtitle}
                  </span>
                  <h4 className="text-2xl font-serif font-light text-white mb-2">
                    {currentStep.title}
                  </h4>
                  <p className="text-xs text-[#e8ded1] font-light leading-relaxed">
                    {currentStep.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

