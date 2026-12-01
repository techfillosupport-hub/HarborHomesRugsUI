import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  rugPurchased: string;
  rating: number;
  comment: string;
  roomImage: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'Ananya Sharma',
    role: 'Principal Interior Designer',
    location: 'South Mumbai, India',
    rugPurchased: "Turkish Oushak Muted Sage (9' x 12')",
    rating: 5,
    comment: 'The tonal variation (abrash) in the sage wool is extraordinary. My clients were floored by the plush thickness and authentic artisanal finish. Delivery arrived ahead of schedule in custom protective packaging.',
    roomImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-2',
    author: 'Eleanor Vance',
    role: 'Verified Etsy Collector',
    location: 'Brooklyn, New York',
    rugPurchased: "Pastel Blush & Terracotta Oushak (8' x 10')",
    rating: 5,
    comment: 'I hesitated ordering a handmade carpet internationally, but Harbor Home Rugs sent loom progress photos throughout! The blush pastel tones look sun-drenched and timeless in our brownstone living room.',
    roomImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rev-3',
    author: 'Vikramaditya Singh',
    role: 'Homeowner & Art Collector',
    location: 'Lutyens Delhi, India',
    rugPurchased: "Celadon Green & Gold Silk-Wool Oushak (10' x 14')",
    rating: 5,
    comment: 'The subtle bamboo silk highlights catch evening chandelier light beautifully. Having the signed weaver note added a deeply personal touch that mass-market stores can never replicate.',
    roomImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'
  }
];

export const CustomerTestimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-[#ebdcd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#996535] font-semibold mb-1">
              <Star className="w-3.5 h-3.5 fill-[#996535] text-[#996535]" />
              4.98 / 5.0 Average Rating Across 200+ Homes
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#24211e]">
              In Real Homes Around the World
            </h2>
          </div>
          <p className="text-sm text-[#706458] max-w-md mt-3 md:mt-0 font-light">
            Trusted by architects, homeowners, and collectors from Mumbai to New York.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#faf8f5] rounded-sm border border-[#e8ded3] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition"
            >
              <div>
                <div className="h-44 overflow-hidden bg-stone-200 relative">
                  <img
                    src={t.roomImage}
                    alt={t.rugPurchased}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm text-white text-[10px] px-2.5 py-0.5 rounded flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[#d8a868]" />
                    Verified Buyer · {t.location}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-[#4a423a] font-light leading-relaxed italic mb-4 relative">
                    <Quote className="w-4 h-4 text-[#d4c5b3] inline mr-1 -mt-1" />
                    {t.comment}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-white border-t border-[#ede5db]">
                <div className="text-sm font-serif font-medium text-[#24211e]">
                  {t.author}
                </div>
                <div className="text-[11px] text-[#706458]">{t.role}</div>
                <div className="text-[10px] text-[#996535] font-medium mt-1">
                  Purchased: {t.rugPurchased}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

