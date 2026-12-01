'use client';

import React, { useState } from 'react';
import { X, Sparkles, Check, Send, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CustomRugModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomRugModal: React.FC<CustomRugModalProps> = ({ isOpen, onClose }) => {
  const { showToast, formatPrice } = useStore();
  const [shape, setShape] = useState<'Rectangular' | 'Round' | 'Runner' | 'Organic'>('Rectangular');
  const [widthFt, setWidthFt] = useState('8');
  const [lengthFt, setLengthFt] = useState('10');
  const [material, setMaterial] = useState('100% Handspun Highland Wool');
  const [palette, setPalette] = useState('Muted Sage & Ivory');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const areaSqFt = Math.max(1, (Number(widthFt) || 8) * (Number(lengthFt) || 10));
  const ratePerSqFt = material.includes('Silk') ? 2200 : material.includes('Bamboo') ? 1650 : 1200;
  const estimatedPrice = areaSqFt * ratePerSqFt;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Bespoke Rug CAD & Swatch Box Request Submitted!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-sm shadow-2xl border border-[#ded5cb] overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-5 bg-[#24211e] text-[#fcf9f5] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#d8a868] font-semibold block">
              Bespoke Atelier & CAD Renderings
            </span>
            <h3 className="text-xl font-serif font-light text-white mt-0.5">
              Custom Size & Swatch Request
            </h3>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
              <Check className="w-7 h-7" />
            </div>
            <h4 className="text-2xl font-serif text-[#24211e]">Request Received!</h4>
            <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
              Thank you{customerName ? `, ${customerName}` : ''}. Our master rug designers in Jaipur will prepare a custom 3D room rendering and pom-pom wool swatch kit for your <strong>{widthFt}' x {lengthFt}' {shape}</strong> rug in <strong>{palette}</strong>.
            </p>
            <div className="pt-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 bg-[#996535] text-white text-xs uppercase tracking-widest rounded hover:bg-[#b07742] transition"
              >
                Return to Store
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            {/* Shape Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-2">
                1. Silhouette Shape
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['Rectangular', 'Round', 'Runner', 'Organic'] as const).map(s => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setShape(s)}
                    className={`py-2 text-xs rounded border transition ${
                      shape === s
                        ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                        : 'border-[#ded5cb] text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Dimensions */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-1.5">
                  Width (Feet)
                </label>
                <input
                  type="number"
                  min="2"
                  max="30"
                  value={widthFt}
                  onChange={(e) => setWidthFt(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-1.5">
                  Length (Feet)
                </label>
                <input
                  type="number"
                  min="2"
                  max="40"
                  value={lengthFt}
                  onChange={(e) => setLengthFt(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
              </div>
            </div>

            {/* Material & Palette */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-1.5">
                  Fiber & Weave Grade
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                >
                  <option>100% Handspun Highland Wool</option>
                  <option>New Zealand Wool & Bamboo Silk Blend</option>
                  <option>100% Pure Mulberry Silk</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-1.5">
                  Preferred Color Direction
                </label>
                <select
                  value={palette}
                  onChange={(e) => setPalette(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                >
                  <option>Muted Sage & Ivory</option>
                  <option>Blush Pink & Terracotta</option>
                  <option>Indigo Blue & Burnt Rust</option>
                  <option>Champagne Gold & Slate</option>
                  <option>Raw Un-Dyed Oatmeal</option>
                </select>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-1.5">
                  Your Name / Studio
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aarav Mehta Interiors"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#52483e] mb-1.5">
                  Email or WhatsApp Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. studio@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
              </div>
            </div>

            {/* Estimate Box */}
            <div className="p-4 bg-[#faf3ea] border border-[#e3cbb0] rounded flex items-center justify-between">
              <div>
                <span className="text-[11px] text-[#784e27] uppercase tracking-wider font-semibold block">
                  Instant Loom Estimate ({areaSqFt} sq. ft.)
                </span>
                <span className="text-xs text-[#594f45]">
                  Includes free pom-pom swatch box & CAD preview
                </span>
              </div>
              <div className="text-xl font-serif font-semibold text-[#24211e]">
                ~{formatPrice(estimatedPrice)}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3.5 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium rounded transition flex items-center justify-center gap-2 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request Custom CAD & Swatches</span>
              </button>

              <a
                href={`https://wa.me/911413987000?text=Hello%20Harbor%20Homes,%20I%20would%20like%20a%20custom%20${widthFt}x${lengthFt}%20${shape}%20rug%20in%20${encodeURIComponent(material)}%20(${encodeURIComponent(palette)}).`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3.5 border border-[#ded5cb] hover:border-[#996535] text-stone-800 text-xs font-medium rounded flex items-center gap-1.5 transition"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
