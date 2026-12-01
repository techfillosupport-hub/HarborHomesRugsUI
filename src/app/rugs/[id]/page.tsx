'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { CartDrawer } from '../../../components/CartDrawer';
import { WishlistDrawer } from '../../../components/WishlistDrawer';
import { SearchModal } from '../../../components/SearchModal';
import { CheckoutModal } from '../../../components/CheckoutModal';
import { RoomVisualizerModal } from '../../../components/RoomVisualizerModal';
import { ProductCard } from '../../../components/ProductCard';
import { MOCK_RUGS } from '../../../data/rugs';
import { useStore } from '../../../context/StoreContext';
import { Rug } from '../../../types/rug';
import {
  Star, Check, Heart, ShoppingBag, Truck, RefreshCw, ShieldCheck,
  MessageSquare, Maximize2, ArrowLeft, ZoomIn, Sparkles
} from 'lucide-react';

export default function RugDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const rug = MOCK_RUGS.find(r => r.id === id);

  if (!rug) {
    notFound();
  }

  const { formatPrice, toggleWishlist, isWishlisted, addToCart } = useStore();
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number; active: boolean }>({ x: 50, y: 50, active: false });

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);

  const selectedSize = rug.sizes[selectedSizeIdx] || rug.sizes[0];
  const wishlisted = isWishlisted(rug.id);
  const relatedRugs = MOCK_RUGS.filter(r => r.id !== rug.id).slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y, active: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5]">
      <Header
        onSearchClick={() => setIsSearchOpen(true)}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onOpenVisualizer={() => setIsVisualizerOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-stone-500 mb-8">
          <Link href="/" className="hover:text-[#996535] flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Collection
          </Link>
          <span>/</span>
          <span>{rug.category}</span>
          <span>/</span>
          <span className="text-[#24211e] font-medium truncate">{rug.name}</span>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery with Macro Texture Zoom (Left) */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="relative aspect-[4/5] bg-[#f4ece1] rounded-sm overflow-hidden border border-[#e7ded4] cursor-zoom-in group"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomPos(prev => ({ ...prev, active: false }))}
            >
              <img
                src={rug.images[activeImg] || rug.images[0]}
                alt={rug.name}
                className="w-full h-full object-cover transition-transform duration-200"
                style={
                  zoomPos.active
                    ? {
                        transform: 'scale(1.85)',
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                      }
                    : undefined
                }
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none">
                {rug.isReadyToShip && (
                  <span className="bg-[#284935] text-white text-[10px] font-medium tracking-wider uppercase px-3 py-1 rounded shadow flex items-center gap-1">
                    <Check className="w-3 h-3" /> Ready to Ship
                  </span>
                )}
                <span className="bg-black/65 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded flex items-center gap-1">
                  <ZoomIn className="w-3 h-3 text-[#d8a868]" /> Hover to inspect weave knots
                </span>
              </div>

              {/* Room AR Button */}
              <button
                onClick={() => setIsVisualizerOpen(true)}
                className="absolute bottom-4 right-4 bg-[#24211e]/90 hover:bg-[#996535] text-white text-xs uppercase tracking-wider px-4 py-2 rounded flex items-center gap-2 backdrop-blur-md transition shadow-xl"
              >
                <Maximize2 className="w-4 h-4 text-[#d8a868]" />
                <span>Preview In Your Room AR</span>
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {rug.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-24 rounded-sm overflow-hidden border-2 transition ${
                    activeImg === i ? 'border-[#996535] shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Gallery angle" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details & Buy Box (Right) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs text-[#996535] font-semibold tracking-[0.2em] uppercase mb-2">
                <span>{rug.collection}</span>
                <span className="flex items-center gap-1 text-stone-600 font-normal">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {rug.rating} ({rug.reviewsCount} Etsy & Direct Reviews)
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <h1 className="text-3xl sm:text-4xl font-serif font-light text-[#24211e] leading-tight">
                  {rug.name}
                </h1>
                <button
                  onClick={() => toggleWishlist(rug.id)}
                  className={`p-3 rounded-full border transition shrink-0 ${
                    wishlisted ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white border-[#ded5cb] text-stone-400 hover:text-stone-800'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <p className="text-xs font-mono text-stone-400 mt-1">SKU: {rug.sku}</p>
            </div>

            {/* Price */}
            <div className="py-4 border-y border-[#e7ded4] flex items-baseline gap-4 flex-wrap">
              <span className="text-3xl font-serif font-medium text-[#24211e]">
                {formatPrice(selectedSize.price)}
              </span>
              {selectedSize.originalPrice && (
                <span className="text-base text-stone-400 line-through">
                  {formatPrice(selectedSize.originalPrice)}
                </span>
              )}
              <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-0.5 rounded">
                Complimentary Shipping & Taxes Included
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-[#4a423a] font-light leading-relaxed">
              {rug.description}
            </p>

            {/* Key Features */}
            <div className="space-y-2">
              {rug.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#594f45]">
                  <Sparkles className="w-3.5 h-3.5 text-[#996535] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#24211e]">Select Size</span>
                <Link href="/#size-guide" className="text-[#996535] hover:underline font-medium">
                  View Placement Guide
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {rug.sizes.map((s, idx) => (
                  <button
                    key={s.sizeLabel}
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`p-3 rounded-sm border text-left transition ${
                      selectedSizeIdx === idx
                        ? 'border-[#996535] bg-[#faf3ea] text-[#996535] ring-1 ring-[#996535]'
                        : 'border-[#ded5cb] bg-white hover:border-stone-400 text-stone-700'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#24211e]">{s.sizeLabel}</div>
                    <div className="text-[11px] text-stone-500">{s.dimensionsCm}</div>
                    <div className="text-xs font-semibold text-[#996535] mt-1">{formatPrice(s.price)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  addToCart(rug, selectedSize.sizeLabel, selectedSize.price);
                  setIsCartOpen(true);
                }}
                className="flex-1 py-4 px-8 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium transition flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Shopping Bag</span>
              </button>

              <a
                href={`https://wa.me/911413987000?text=Hello%20Harbor%20Homes,%20I%20am%20interested%20in%20${encodeURIComponent(rug.name)}%20(${selectedSize.sizeLabel})`}
                target="_blank"
                rel="noreferrer"
                className="py-4 px-6 bg-white border border-[#ded5cb] hover:border-[#996535] text-stone-800 text-xs uppercase tracking-wider font-medium transition flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Concierge Chat</span>
              </a>
            </div>

            {/* Specifications Table */}
            <div className="bg-white p-5 rounded-sm border border-[#e7ded4] space-y-2.5 text-xs">
              <h3 className="font-semibold uppercase tracking-wider text-[#24211e] pb-2 border-b border-[#f0e7dc]">
                Heirloom Craft Specifications
              </h3>
              <div className="grid grid-cols-2 gap-y-2 text-[#594f45]">
                <span className="text-stone-400">Material:</span>
                <span className="font-medium text-stone-800">{rug.material}</span>
                <span className="text-stone-400">Technique:</span>
                <span className="font-medium text-stone-800">{rug.specifications.technique}</span>
                <span className="text-stone-400">Knot Density:</span>
                <span className="font-medium text-stone-800">{rug.specifications.knotDensity}</span>
                <span className="text-stone-400">Pile Height:</span>
                <span className="font-medium text-stone-800">{rug.specifications.pileHeight}</span>
                <span className="text-stone-400">Origin Loom:</span>
                <span className="font-medium text-stone-800">{rug.specifications.origin}</span>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3 text-center pt-2">
              <div className="p-3 bg-white border border-[#ede5db] rounded-sm text-[11px] text-stone-600">
                <Truck className="w-4 h-4 text-[#996535] mx-auto mb-1" />
                Free Insured Delivery
              </div>
              <div className="p-3 bg-white border border-[#ede5db] rounded-sm text-[11px] text-stone-600">
                <RefreshCw className="w-4 h-4 text-[#996535] mx-auto mb-1" />
                15-Day Home Trial
              </div>
              <div className="p-3 bg-white border border-[#ede5db] rounded-sm text-[11px] text-stone-600">
                <ShieldCheck className="w-4 h-4 text-[#996535] mx-auto mb-1" />
                Certified Authentic
              </div>
            </div>
          </div>
        </div>

        {/* Related Rugs */}
        <section className="mt-24 pt-16 border-t border-[#e7ded4]">
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#24211e] mb-8">
            You May Also Admire
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedRugs.map(rel => (
              <ProductCard
                key={rel.id}
                rug={rel}
                onQuickView={() => {
                  window.location.href = `/rugs/${rel.id}`;
                }}
                onVisualizeRoom={() => setIsVisualizerOpen(true)}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onQuickView={(r: Rug) => {
          window.location.href = `/rugs/${r.id}`;
        }}
        onOpenCart={() => setIsCartOpen(true)}
      />
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectRug={(r: Rug) => {
          window.location.href = `/rugs/${r.id}`;
        }}
        onSearchTag={() => {
          window.location.href = `/#catalog`;
        }}
      />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
      <RoomVisualizerModal
        isOpen={isVisualizerOpen}
        onClose={() => setIsVisualizerOpen(false)}
        initialRug={rug}
        onAddToCart={(r, s, p) => {
          addToCart(r, s, p);
          setIsCartOpen(true);
        }}
      />
    </div>
  );
}
