import React from 'react';
import { ArrowRight, CheckCircle2, Palette } from 'lucide-react';

export const CustomRugBanner: React.FC<{ onOpenCustomModal?: () => void }> = ({ onOpenCustomModal }) => {
  return (
    <section id="custom-rugs" className="py-20 bg-[#f4ece1] border-b border-[#ded2c3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#24211e] text-[#fbf8f5] rounded-sm p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle background graphic */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
              alt="Custom Rug Craft"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 max-w-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d8a868] font-semibold block mb-2">
              For Architects & Interior Designers
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light mb-4 text-white">
              Bespoke & Custom Rug Studio
            </h2>
            <p className="text-sm text-[#ded3c5] font-light leading-relaxed mb-8">
              Need custom dimensions, organic silhouettes, or exact Pantone color matching for your residential 
              or hospitality project? Our design team collaborates directly with you from CAD render to loom.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-xs text-[#cfc2b2]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d8a868]" />
                <span>Custom sizes up to 30 ft seamless</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d8a868]" />
                <span>Over 3,000 Pom-Pom yarn colors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d8a868]" />
                <span>CAD 3D Room Renderings</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d8a868]" />
                <span>.NET API Headless B2B Integration</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenCustomModal}
                className="px-6 py-3.5 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium transition inline-flex items-center gap-2 shadow-lg"
              >
                <Palette className="w-4 h-4" />
                <span>Configure Custom Rug & Swatches</span>
              </button>

              <a
                href="https://wa.me/911413987000"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-transparent border border-[#998774] hover:border-white text-white text-xs uppercase tracking-[0.2em] font-medium transition inline-flex items-center gap-2"
              >
                <span>Consult Rug Specialist</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
