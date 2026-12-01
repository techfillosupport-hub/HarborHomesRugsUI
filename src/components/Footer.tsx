import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, Share2, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1b1917] text-[#ded6cb] pt-16 pb-12 border-t border-[#3b342e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-[#3b342e]">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block bg-[#faf8f5] p-2.5 rounded-sm">
              <img
                src="/images/logo/logo-horizontal.png"
                alt="HarborHomeRugs"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#a39383] font-light leading-relaxed max-w-sm pt-1">
              Comfort · Style · Timeless Rugs That Make a Home. Heirloom handmade carpets crafted by generational master weavers in Rajasthan and Kashmir.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 bg-[#26221f] hover:bg-[#996535] text-white rounded-full transition" aria-label="Website" title="Global Store">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-[#26221f] hover:bg-[#996535] text-white rounded-full transition" aria-label="Social" title="Share & Community">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="mailto:concierge@harborhomesrugs.com" className="p-2 bg-[#26221f] hover:bg-[#996535] text-white rounded-full transition" aria-label="Email" title="Email Concierge">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Experience Stores */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8a868]">
              Experience Stores
            </h4>
            <ul className="space-y-2 text-xs text-[#b8a896] font-light">
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#996535] shrink-0 mt-0.5" />
                <span>Mumbai: Mahalaxmi Mill Compound</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#996535] shrink-0 mt-0.5" />
                <span>New Delhi: Mehrauli Heritage Lane</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#996535] shrink-0 mt-0.5" />
                <span>Jaipur: Mansarovar Artisan Hub</span>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#996535] shrink-0 mt-0.5" />
                <span>Bengaluru: Indiranagar 100ft Rd</span>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8a868]">
              Customer Care & Shops
            </h4>
            <ul className="space-y-2 text-xs text-[#b8a896] font-light">
              <li>
                <a
                  href="https://www.etsy.com/in-en/shop/HarborHomeRugs"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5 text-[#d8a868] font-medium"
                >
                  <span>★ Visit Official Etsy Store</span>
                </a>
              </li>
              <li><Link href="#custom-rugs" className="hover:text-white transition">Custom Size Consultation</Link></li>
              <li><a href="#" className="hover:text-white transition">Carpet Care & Wool Washing Guide</a></li>
              <li><a href="#" className="hover:text-white transition">Certificate of Authenticity</a></li>
              <li><a href="#" className="hover:text-white transition">Worldwide Express Shipping Info</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8a868]">
              The Rug Journal
            </h4>
            <p className="text-xs text-[#a39383] font-light leading-relaxed">
              Subscribe for new collection debuts, artisan stories, and interior design curations.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full text-xs px-3 py-2 bg-[#2a2622] border border-[#403830] text-white rounded-l focus:outline-none focus:border-[#996535]"
              />
              <button className="px-4 py-2 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-wider font-medium rounded-r transition">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7d7062] font-light">
          <p>© {new Date().getFullYear()} Harbor Homes Rugs Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <span>Powered by Next.js & .NET API</span>
            <Link href="#" className="hover:underline">Privacy Policy</Link>
            <Link href="#" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
