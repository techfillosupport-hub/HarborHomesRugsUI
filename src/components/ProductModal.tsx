'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Rug } from '../types/rug';
import { X, Check, Star, ShieldCheck, Heart, ShoppingBag, Truck, RefreshCw, MessageSquare, Maximize2, ExternalLink } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface ProductModalProps {
  rug: Rug | null;
  onClose: () => void;
  onAddToCart?: (rug: Rug, size: string, price: number) => void;
  onOpenVisualizer?: (rug: Rug) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  rug,
  onClose,
  onAddToCart,
  onOpenVisualizer
}) => {
  const { formatPrice, toggleWishlist, isWishlisted } = useStore();
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [addedNotice, setAddedNotice] = useState(false);

  if (!rug) return null;

  const selectedSize = rug.sizes[selectedSizeIndex] || rug.sizes[0];
  const wishlisted = isWishlisted(rug.id);

  const handleAdd = () => {
    onAddToCart?.(rug, selectedSize.sizeLabel, selectedSize.price);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl border border-[#ded5cb] overflow-hidden my-8 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-md transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 bg-[#f6eee3] flex flex-col justify-between p-6">
          <div className="relative aspect-[4/5] rounded overflow-hidden bg-white shadow-inner mb-4">
            <img
              src={rug.images[activeImgIndex] || rug.images[0]}
              alt={rug.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            {rug.isReadyToShip && (
              <span className="absolute top-3 left-3 bg-[#284935] text-white text-[10px] font-medium tracking-wider uppercase px-2.5 py-1 rounded shadow flex items-center gap-1">
                <Check className="w-3 h-3" /> Ready to Ship
              </span>
            )}

            {/* Room AR Button on Image */}
            {onOpenVisualizer && (
              <button
                onClick={() => {
                  onClose();
                  onOpenVisualizer(rug);
                }}
                className="absolute bottom-3 right-3 bg-[#24211e]/90 hover:bg-[#996535] text-white text-[11px] uppercase tracking-wider px-3 py-1.5 rounded flex items-center gap-1.5 backdrop-blur-md transition shadow-lg"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#d8a868]" />
                <span>See in Room AR</span>
              </button>
            )}
          </div>

          {/* Thumbnails */}
          {rug.images.length > 1 && (
            <div className="flex gap-2 justify-center">
              {rug.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImgIndex(i)}
                  className={`w-16 h-16 rounded overflow-hidden border-2 transition ${
                    activeImgIndex === i ? 'border-[#996535]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Details & Purchase */}
        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto space-y-6 flex flex-col justify-between">
          <div>
            {/* Collection tag & Rating */}
            <div className="flex items-center justify-between text-xs text-[#996535] font-semibold tracking-wider uppercase mb-1">
              <span>{rug.collection}</span>
              <span className="flex items-center gap-1 text-stone-600 font-normal">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {rug.rating} ({rug.reviewsCount} verified reviews)
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 mb-2">
              <h2 className="text-2xl font-serif font-light text-[#24211e]">
                {rug.name}
              </h2>
              <button
                onClick={() => toggleWishlist(rug.id)}
                className={`p-2 rounded-full border transition shrink-0 ${
                  wishlisted ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-stone-200 text-stone-400 hover:text-stone-700'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Live Price Display */}
            <div className="flex items-baseline gap-3 mb-4 flex-wrap">
              <span className="text-2xl font-serif font-medium text-[#24211e]">
                {formatPrice(selectedSize.price)}
              </span>
              {selectedSize.originalPrice && (
                <span className="text-sm text-stone-400 line-through">
                  {formatPrice(selectedSize.originalPrice)}
                </span>
              )}
              <span className="text-xs text-emerald-700 font-medium">
                (Inclusive of taxes & free shipping)
              </span>
            </div>

            <p className="text-xs text-stone-600 font-light leading-relaxed mb-5">
              {rug.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#52483e]">Select Rug Size</span>
                <span className="text-[#996535] font-medium">Custom sizes available</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {rug.sizes.map((s, idx) => (
                  <button
                    key={s.sizeLabel}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`p-2.5 text-left rounded border transition ${
                      selectedSizeIndex === idx
                        ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                        : 'border-[#ded4c7] hover:border-stone-400 text-stone-700'
                    }`}
                  >
                    <div className="text-xs font-semibold">{s.sizeLabel}</div>
                    <div className="text-[11px] text-stone-500">{s.dimensionsCm}</div>
                    <div className="text-xs font-medium text-stone-900 mt-0.5">{formatPrice(s.price)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Specifications Card */}
            <div className="bg-[#faf7f2] p-3.5 rounded border border-[#ede3d8] space-y-1.5 text-xs text-[#594f45] mb-6">
              <div className="flex justify-between">
                <span className="text-stone-500">Material:</span>
                <span className="font-medium text-right text-stone-800">{rug.material}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Weave:</span>
                <span className="font-medium text-stone-800">{rug.weaveType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Knot Density:</span>
                <span className="font-medium text-stone-800">{rug.specifications.knotDensity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Origin Loom:</span>
                <span className="font-medium text-stone-800">{rug.specifications.origin}</span>
              </div>
            </div>

            {/* Artisan Story Snippet */}
            {rug.artisanStory && (
              <div className="border-t border-[#f0e7dc] pt-4 mb-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#996535] mb-1">
                  Master Artisan Note
                </div>
                <p className="text-xs text-stone-600 italic font-light">
                  "{rug.artisanStory.quote}" — {rug.artisanStory.name} ({rug.artisanStory.village})
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-[#f0e7dc]">
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium transition flex items-center justify-center gap-2 shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{addedNotice ? 'Added to Bag ✓' : 'Add To Shopping Bag'}</span>
              </button>

              <a
                href={`https://wa.me/911413987000?text=Hello%20Harbor%20Homes,%20I%20am%20interested%20in%20${encodeURIComponent(rug.name)}%20(${selectedSize.sizeLabel})`}
                target="_blank"
                rel="noreferrer"
                className="py-3.5 px-4 border border-[#ded5cb] hover:border-[#996535] text-stone-800 text-xs font-medium transition flex items-center justify-center gap-1.5"
                title="Ask a question on WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>

            {/* Guarantees */}
            <div className="flex items-center justify-around text-[11px] text-stone-500 pt-1">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#996535]" /> Free Shipping
              </span>
              <span className="flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 text-[#996535]" /> 15-Day Home Trial
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#996535]" /> Authentic Wool
              </span>
            </div>

            {/* Full Page Link */}
            <div className="text-center pt-1">
              <Link
                href={`/rugs/${rug.id}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs text-[#996535] hover:underline font-medium"
              >
                <span>Open Full Product Page & Macro Knot Zoom</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
