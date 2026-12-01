import React from 'react';
import { Sparkles, HeartHandshake, Quote } from 'lucide-react';

export const ArtisanSpotlight: React.FC = () => {
  return (
    <section id="artisans" className="py-24 bg-[#201d1a] text-[#f7f2ea]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#352e28] text-[#d8a868] text-xs uppercase tracking-[0.25em] font-medium mb-4">
            <HeartHandshake className="w-4 h-4 text-[#d8a868]" />
            Dignity at the Loom
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-white mb-4">
            Meet the Masters Behind Every Knot
          </h2>
          <p className="text-sm sm:text-base text-[#cfc2b2] font-light leading-relaxed">
            We work directly with over 40,000 rural weavers across 600 villages in India. 
            Eliminating middlemen guarantees living wages, healthcare, and education for artisan families.
          </p>
        </div>

        {/* Artisan Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Card 1: Shanti Devi */}
          <div className="bg-[#2a2622] rounded-sm p-6 sm:p-8 border border-[#403830] flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-xl">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0 border-2 border-[#996535]">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
                alt="Shanti Devi Master Weaver"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-xl font-serif text-white">Shanti Devi</h3>
                  <span className="text-xs text-[#d8a868] tracking-wider uppercase font-medium">
                    Manpura Village, Rajasthan · 24 Yrs Mastery
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#ded3c5] italic font-light leading-relaxed mb-4 flex items-start gap-2">
                <Quote className="w-4 h-4 text-[#996535] shrink-0 mt-0.5" />
                "When my hands touch the loom, I weave not just threads, but the stories of our village courtyard at dusk. Manchaha gives us independent voice and dignity."
              </p>
              <div className="text-[11px] text-[#a89988] bg-[#1c1917] p-3 rounded border border-[#383129]">
                Awarded the Global Artisan Excellence Medal for the "Desert Bloom" Hand-Knotted series.
              </div>
            </div>
          </div>

          {/* Card 2: Ustad Ghulam Rasool */}
          <div className="bg-[#2a2622] rounded-sm p-6 sm:p-8 border border-[#403830] flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-xl">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0 border-2 border-[#996535]">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                alt="Ustad Ghulam Rasool Silk Weaver"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-xl font-serif text-white">Ustad Ghulam Rasool</h3>
                  <span className="text-xs text-[#d8a868] tracking-wider uppercase font-medium">
                    Srinagar Craft Quarter · 32 Yrs Mastery
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#ded3c5] italic font-light leading-relaxed mb-4 flex items-start gap-2">
                <Quote className="w-4 h-4 text-[#996535] shrink-0 mt-0.5" />
                "Silk teaches patience. A single carpet can take three master weavers an entire winter to finish. We weave dreams that outlive generations."
              </p>
              <div className="text-[11px] text-[#a89988] bg-[#1c1917] p-3 rounded border border-[#383129]">
                Specialist in ultra-fine 280 knots/sq. inch Persian Senneh knotting techniques.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

