'use client';

import React, { useState } from 'react';
import { Rug } from '../types/rug';
import { Heart, Star, Sparkles, Eye, Check, Maximize2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  rug: Rug;
  onQuickView: (rug: Rug) => void;
  onVisualizeRoom?: (rug: Rug) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  rug,
  onQuickView,
  onVisualizeRoom
}) => {
  const { formatPrice, toggleWishlist, isWishlisted } = useStore();
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const selectedSize = rug.sizes[selectedSizeIndex] || rug.sizes[0];
  const wishlisted = isWishlisted(rug.id);

  // Compute discount percentage if original price exists
  const discountPct = selectedSize.originalPrice
    ? Math.round(((selectedSize.originalPrice - selectedSize.price) / selectedSize.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-sm border border-[#ece4d9] hover:border-[#b89574] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl">
      {/* Top Image Preview & Badges */}
      <div
        className="relative aspect-[4/5] bg-[#f5ede3] overflow-hidden cursor-pointer"
        onMouseEnter={() => rug.images.length > 1 && setImageIndex(1)}
        onMouseLeave={() => setImageIndex(0)}
        onClick={() => onQuickView(rug)}
      >
        <img
          src={rug.images[imageIndex] || rug.images[0]}
          alt={rug.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {rug.isBestseller && (
            <span className="bg-[#24211e] text-[#d8a868] text-[10px] font-medium tracking-widest uppercase px-2 py-0.5 rounded shadow">
              Bestseller
            </span>
          )}
          {rug.isReadyToShip ? (
            <span className="bg-[#284935] text-white text-[10px] font-medium tracking-wider uppercase px-2 py-0.5 rounded shadow flex items-center gap-1">
              <Check className="w-2.5 h-2.5" /> Ready to Ship
            </span>
          ) : (
            <span className="bg-[#8c7456] text-white text-[10px] font-medium tracking-wider uppercase px-2 py-0.5 rounded shadow">
              Made to Order
            </span>
          )}
          {discountPct > 0 && (
            <span className="bg-rose-800 text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded shadow w-fit">
              {discountPct}% Off
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(rug.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
            wishlisted
              ? 'bg-rose-50 text-rose-600 shadow'
              : 'bg-white/80 hover:bg-white text-stone-700 hover:text-black'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Actions Hover Bar */}
        <div className="absolute bottom-0 inset-x-0 bg-[#24211e]/95 text-white flex items-center divide-x divide-stone-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(rug);
            }}
            className="flex-1 py-2.5 px-3 text-[11px] uppercase tracking-[0.15em] font-medium hover:text-[#d8a868] transition flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-[#d8a868]" />
            <span>Quick View</span>
          </button>

          {onVisualizeRoom && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onVisualizeRoom(rug);
              }}
              className="flex-1 py-2.5 px-3 text-[11px] uppercase tracking-[0.15em] font-medium hover:text-[#d8a868] transition flex items-center justify-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#d8a868]" />
              <span>See In Room</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Weave & Rating Info */}
          <div className="flex items-center justify-between text-[11px] text-[#996535] font-semibold tracking-wider uppercase mb-1">
            <span>{rug.weaveType}</span>
            <span className="flex items-center gap-1 text-stone-600 font-normal">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {rug.rating} ({rug.reviewsCount})
            </span>
          </div>

          {/* Rug Name */}
          <h3
            onClick={() => onQuickView(rug)}
            className="text-base font-serif font-normal text-[#24211e] hover:text-[#996535] cursor-pointer transition-colors line-clamp-1 mb-1"
          >
            {rug.name}
          </h3>

          {/* Material description */}
          <p className="text-xs text-[#706458] font-light line-clamp-1 mb-3">
            {rug.material}
          </p>

          {/* Size Pills */}
          <div className="flex items-center gap-1.5 flex-wrap mb-4">
            {rug.sizes.map((s, idx) => (
              <button
                key={s.sizeLabel}
                onClick={() => setSelectedSizeIndex(idx)}
                className={`text-[11px] px-2 py-0.5 rounded border transition-colors ${
                  selectedSizeIndex === idx
                    ? 'border-[#996535] bg-[#faf3ea] text-[#996535] font-medium'
                    : 'border-[#e8ded3] bg-white text-stone-600 hover:border-stone-400'
                }`}
              >
                {s.sizeLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-[#f2ebe2] flex items-baseline justify-between">
          <div>
            <span className="text-lg font-serif font-medium text-[#24211e]">
              {formatPrice(selectedSize.price)}
            </span>
            {selectedSize.originalPrice && (
              <span className="text-xs text-stone-400 line-through ml-2">
                {formatPrice(selectedSize.originalPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => onQuickView(rug)}
            className="text-xs uppercase tracking-wider text-[#996535] hover:text-[#784e27] font-semibold"
          >
            Details →
          </button>
        </div>
      </div>
    </div>
  );
};
