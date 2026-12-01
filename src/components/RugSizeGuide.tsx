'use client';

import React, { useState } from 'react';
import { Ruler, Info, Check } from 'lucide-react';

interface RoomGuide {
  id: 'living' | 'bedroom' | 'dining';
  title: string;
  recommendedSizes: string[];
  rule: string;
  tips: string[];
}

const GUIDES: RoomGuide[] = [
  {
    id: 'living',
    title: 'Living Room',
    recommendedSizes: ["8' x 10'", "9' x 12'", "10' x 14'"],
    rule: 'At least the front legs of your sofa and accent chairs should rest comfortably on the rug.',
    tips: [
      "5' x 8': Best for compact apartments or anchoring a coffee table only.",
      "8' x 10': The classic standard—fits front sofa legs comfortably with 12–18 in of bare floor showing around room perimeter.",
      "9' x 12' or 10' x 14': Luxury grand salons where all sofa and armchair legs sit fully atop the carpet."
    ]
  },
  {
    id: 'bedroom',
    title: 'Master & Guest Bedrooms',
    recommendedSizes: ["6' x 9'", "8' x 10'", "9' x 12'"],
    rule: 'Place the rug perpendicular under the lower two-thirds of the bed, stopping just ahead of the nightstands.',
    tips: [
      "6' x 9': Ideal for Queen beds—extends 18–24 inches past the sides for soft morning footing.",
      "8' x 10': Recommended for King or Queen beds with generous walk-around margin.",
      "9' x 12': Grand master suites where bed, nightstands, and end-of-bed bench all sit together."
    ]
  },
  {
    id: 'dining',
    title: 'Dining Room',
    recommendedSizes: ["8' x 10'", "9' x 12'", "10' x 14'"],
    rule: 'Add at least 24 inches (2 feet) on every side of your dining table so chair back legs never catch the rug edge when pulled out.',
    tips: [
      "6-Seater Table: Choose at least an 8' x 10' low-pile hand-knotted wool rug.",
      "8 to 10-Seater Table: Opt for 9' x 12' or 10' x 14' for unobstructed seating.",
      "Material Tip: Naturally lanolin-rich Oushak wool resists dining stains and slides smoothly under chairs."
    ]
  }
];

export const RugSizeGuide: React.FC<{ onExploreSize?: (size: string) => void }> = ({ onExploreSize }) => {
  const [activeTab, setActiveTab] = useState<'living' | 'bedroom' | 'dining'>('living');
  const current = GUIDES.find(g => g.id === activeTab)!;

  return (
    <section className="py-20 bg-[#f6f1ea] border-b border-[#e8ded3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#996535] font-semibold mb-1">
            <Ruler className="w-3.5 h-3.5" />
            Interior Design Proportion Guide
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#24211e]">
            Find Your Perfect Rug Size
          </h2>
          <p className="text-sm text-[#706458] font-light mt-2">
            Avoid guesswork. Follow our designer proportion rules for effortless visual harmony.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {GUIDES.map(g => (
            <button
              key={g.id}
              onClick={() => setActiveTab(g.id)}
              className={`px-6 py-2.5 text-xs uppercase tracking-widest font-medium rounded-sm border transition-all ${
                activeTab === g.id
                  ? 'bg-[#24211e] border-[#24211e] text-white shadow'
                  : 'bg-white border-[#ded5cb] text-[#4a423a] hover:border-[#996535]'
              }`}
            >
              {g.title}
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-sm border border-[#e7ded4] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Architectural Floorplan Blueprint Visual */}
          <div className="lg:col-span-5 bg-[#faf7f2] border border-[#e5dacd] p-8 rounded-sm flex flex-col items-center justify-center relative min-h-[280px]">
            <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest text-[#996535]">
              Floorplan Blueprint · {current.title}
            </span>

            {activeTab === 'living' && (
              <div className="w-full max-w-[260px] flex flex-col items-center">
                {/* Rug Box */}
                <div className="w-full aspect-[10/8] bg-[#e9dccb] border-2 border-[#996535] rounded-sm relative flex flex-col items-center justify-between p-4 shadow-inner">
                  {/* Sofa */}
                  <div className="w-4/5 h-10 bg-[#24211e] rounded-sm -mt-6 shadow-md flex items-center justify-center text-[10px] text-[#e8ded1] tracking-wider">
                    SOFA (FRONT LEGS ON)
                  </div>
                  {/* Coffee Table */}
                  <div className="w-2/5 h-8 bg-[#b89574] rounded-sm flex items-center justify-center text-[9px] text-white font-medium">
                    COFFEE TABLE
                  </div>
                  {/* Label */}
                  <span className="text-[10px] font-mono text-[#784e27] font-semibold">
                    8' x 10' / 9' x 12' RUG
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'bedroom' && (
              <div className="w-full max-w-[260px] flex flex-col items-center">
                <div className="w-full aspect-[10/8] bg-[#e9dccb] border-2 border-[#996535] rounded-sm relative flex flex-col items-center justify-between p-4 shadow-inner">
                  {/* Bed */}
                  <div className="w-3/5 h-24 bg-[#24211e] rounded-sm -mt-8 shadow-md flex flex-col items-center justify-center text-[10px] text-[#e8ded1] tracking-wider">
                    <span>KING / QUEEN BED</span>
                    <span className="text-[8px] text-[#d8a868] mt-1">LOWER 2/3 ON RUG</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#784e27] font-semibold">
                    18" – 24" SIDE MARGIN
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'dining' && (
              <div className="w-full max-w-[260px] flex flex-col items-center">
                <div className="w-full aspect-[10/8] bg-[#e9dccb] border-2 border-[#996535] rounded-sm relative flex items-center justify-center p-4 shadow-inner">
                  <div className="w-3/5 h-16 bg-[#24211e] rounded-sm shadow-md flex flex-col items-center justify-center text-[10px] text-[#e8ded1] tracking-wider">
                    <span>DINING TABLE</span>
                    <span className="text-[8px] text-[#d8a868] mt-0.5">+24" CHAIR CLEARANCE</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Rules & Tips (Right) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-2xl font-serif text-[#24211e] mb-2">
                {current.title} Placement Rule
              </h3>
              <p className="text-sm text-[#594f45] bg-[#fbf8f4] border-l-2 border-[#996535] p-3.5 rounded-r font-light leading-relaxed">
                {current.rule}
              </p>
            </div>

            <div className="space-y-2.5">
              {current.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#4a423a]">
                  <Check className="w-4 h-4 text-[#996535] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#f0e7dc] flex items-center gap-3 flex-wrap">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#706458]">
                Recommended Sizes:
              </span>
              {current.recommendedSizes.map(size => (
                <button
                  key={size}
                  onClick={() => onExploreSize?.(size)}
                  className="px-3 py-1 bg-[#faf3ea] hover:bg-[#996535] hover:text-white text-[#996535] text-xs font-medium rounded border border-[#e3cbb0] transition"
                >
                  Shop {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

