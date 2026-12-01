'use client';

import React from 'react';
import { X, Heart, ShoppingBag, Eye, Trash2 } from 'lucide-react';
import { Rug } from '../types/rug';
import { useStore } from '../context/StoreContext';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickView: (rug: Rug) => void;
  onOpenCart: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  onQuickView,
  onOpenCart
}) => {
  const { wishlistRugs, toggleWishlist, addToCart, formatPrice } = useStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-[#ede5db]">
          {/* Header */}
          <div className="p-6 border-b border-[#ede5db] flex items-center justify-between bg-[#faf7f2]">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#996535] fill-[#996535]" />
              <h3 className="text-base font-serif font-medium text-[#24211e]">
                Saved Favorites ({wishlistRugs.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-stone-200/60 text-stone-600 transition"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistRugs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <Heart className="w-12 h-12 text-stone-300 mb-3 stroke-[1]" />
                <h4 className="text-base font-serif text-[#24211e] mb-1">Your wishlist is empty</h4>
                <p className="text-xs text-stone-500 max-w-xs mb-6">
                  Tap the heart icon on any rug to save your favorite heirloom designs here.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#996535] text-white text-xs uppercase tracking-wider font-medium rounded hover:bg-[#b07742] transition"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlistRugs.map((rug) => {
                const defaultSize = rug.sizes[0];
                return (
                  <div
                    key={rug.id}
                    className="flex gap-4 p-3 bg-[#faf8f5] rounded border border-[#ede5db] relative group"
                  >
                    <img
                      src={rug.images[0]}
                      alt={rug.name}
                      onClick={() => {
                        onQuickView(rug);
                        onClose();
                      }}
                      className="w-20 h-24 object-cover rounded bg-stone-200 shrink-0 cursor-pointer"
                    />
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <span className="text-[10px] text-[#996535] font-semibold uppercase tracking-wider">
                          {rug.weaveType}
                        </span>
                        <h4
                          onClick={() => {
                            onQuickView(rug);
                            onClose();
                          }}
                          className="text-xs font-serif font-medium text-[#24211e] line-clamp-1 cursor-pointer hover:text-[#996535]"
                        >
                          {rug.name}
                        </h4>
                        <span className="text-xs font-semibold text-[#24211e] block mt-1">
                          From {formatPrice(defaultSize.price)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 gap-2">
                        <button
                          onClick={() => {
                            addToCart(rug, defaultSize.sizeLabel, defaultSize.price);
                            onClose();
                            onOpenCart();
                          }}
                          className="flex-1 py-1.5 px-3 bg-[#24211e] hover:bg-[#996535] text-white text-[11px] uppercase tracking-wider rounded transition flex items-center justify-center gap-1.5"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Move to Bag</span>
                        </button>

                        <button
                          onClick={() => {
                            onQuickView(rug);
                            onClose();
                          }}
                          className="p-1.5 border border-[#ded5cb] rounded hover:border-[#996535] text-stone-600"
                          title="Quick View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => toggleWishlist(rug.id)}
                          className="p-1.5 text-stone-400 hover:text-rose-600 transition"
                          title="Remove from favorites"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

