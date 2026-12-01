'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { HeroBanner } from '../components/HeroBanner';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { RoomCategories } from '../components/RoomCategories';
import { FilterSidebar } from '../components/FilterSidebar';
import { ProductCard } from '../components/ProductCard';
import { CraftsmanshipSection } from '../components/CraftsmanshipSection';
import { RugSizeGuide } from '../components/RugSizeGuide';
import { ArtisanSpotlight } from '../components/ArtisanSpotlight';
import { CustomerTestimonials } from '../components/CustomerTestimonials';
import { CustomRugBanner } from '../components/CustomRugBanner';
import { ProductModal } from '../components/ProductModal';
import { CartDrawer } from '../components/CartDrawer';
import { WishlistDrawer } from '../components/WishlistDrawer';
import { SearchModal } from '../components/SearchModal';
import { RoomVisualizerModal } from '../components/RoomVisualizerModal';
import { CustomRugModal } from '../components/CustomRugModal';
import { CheckoutModal } from '../components/CheckoutModal';
import { Footer } from '../components/Footer';
import { Rug, FilterState } from '../types/rug';
import { RugApiService } from '../services/api';
import { useStore } from '../context/StoreContext';
import { SlidersHorizontal, Sparkles, X, MessageCircle } from 'lucide-react';

const initialFilter: FilterState = {
  searchQuery: '',
  category: 'All',
  style: [],
  weaveType: [],
  material: [],
  color: [],
  size: [],
  readyToShipOnly: false,
  minPrice: 0,
  maxPrice: 500000,
  sortBy: 'featured'
};

export default function HomePage() {
  const { addToCart } = useStore();
  const [filter, setFilter] = useState<FilterState>(initialFilter);
  const [rugs, setRugs] = useState<Rug[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRug, setSelectedRug] = useState<Rug | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [visualizerRug, setVisualizerRug] = useState<Rug | null>(null);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);

  // Load rugs using service (.NET API endpoint or mock fallback)
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const data = await RugApiService.getRugs(filter);
      setRugs(data);
      setLoading(false);
    }
    loadData();
  }, [filter]);

  const handleCategorySelect = (category: string) => {
    setFilter(prev => ({ ...prev, category }));
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCollectionSelect = (collectionName: string) => {
    setFilter(prev => ({ ...prev, searchQuery: collectionName, category: 'All' }));
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSizeExplore = (size: string) => {
    setFilter(prev => ({ ...prev, size: [size] }));
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setFilter(initialFilter);
  };

  const handleAddToCart = (rug: Rug, size: string, price: number) => {
    addToCart(rug, size, price);
    setIsCartOpen(true);
  };

  const handleOpenVisualizer = (rug?: Rug) => {
    if (rug) setVisualizerRug(rug);
    setIsVisualizerOpen(true);
  };

  const hasActiveFilters =
    filter.searchQuery !== '' ||
    filter.category !== 'All' ||
    filter.style.length > 0 ||
    filter.weaveType.length > 0 ||
    filter.color.length > 0 ||
    filter.size.length > 0 ||
    filter.readyToShipOnly ||
    filter.minPrice > 0 ||
    filter.maxPrice < 500000;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5]">
      {/* Navigation Header */}
      <Header
        onSearchClick={() => setIsSearchOpen(true)}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onOpenVisualizer={() => handleOpenVisualizer(rugs[0])}
        onFilterCategory={handleCategorySelect}
      />

      {/* Multi-Slide Editorial Hero Showcase */}
      <HeroBanner onOpenVisualizer={() => handleOpenVisualizer(rugs[0])} />

      {/* Featured Collections */}
      <FeaturedCollections onSelectCollection={handleCollectionSelect} />

      {/* Shop by Room Space */}
      <RoomCategories
        activeCategory={filter.category}
        onSelectCategory={handleCategorySelect}
      />

      {/* Main Catalog & Granular Filter Section */}
      <main id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full scroll-mt-24">
        {/* Section Heading & Mobile Filter Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-6 border-b border-[#e8ded3]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#996535] mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#996535]" />
              <span>Handcrafted Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#24211e]">
              {filter.category === 'All' ? 'All Handcrafted Rugs' : `${filter.category} Rugs`}
            </h2>
            <p className="text-xs text-[#736657] mt-1 font-light">
              Showing {rugs.length} luxury artisan rugs
            </p>
          </div>

          <div className="mt-4 sm:mt-0 flex items-center gap-3">
            <button
              onClick={() => handleOpenVisualizer(rugs[0])}
              className="px-4 py-2 bg-[#24211e] hover:bg-[#996535] text-white text-xs font-medium rounded transition shadow-sm"
            >
              Launch Room AR Preview
            </button>
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden px-4 py-2 bg-white border border-[#ded5cb] text-xs font-medium text-[#24211e] rounded flex items-center gap-2 shadow-sm"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#996535]" />
              <span>{mobileFilterOpen ? 'Hide Filters' : 'Filter & Sort'}</span>
            </button>
          </div>
        </div>

        {/* Active Filter Pills Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs text-stone-500 mr-1">Active Filters:</span>
            {filter.category !== 'All' && (
              <button
                onClick={() => setFilter(prev => ({ ...prev, category: 'All' }))}
                className="px-2.5 py-1 bg-[#faf3ea] border border-[#e3cbb0] text-[#996535] text-xs rounded-full flex items-center gap-1"
              >
                <span>{filter.category}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filter.searchQuery && (
              <button
                onClick={() => setFilter(prev => ({ ...prev, searchQuery: '' }))}
                className="px-2.5 py-1 bg-[#faf3ea] border border-[#e3cbb0] text-[#996535] text-xs rounded-full flex items-center gap-1"
              >
                <span>"{filter.searchQuery}"</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {filter.color.map(c => (
              <button
                key={c}
                onClick={() => setFilter(prev => ({ ...prev, color: prev.color.filter(x => x !== c) }))}
                className="px-2.5 py-1 bg-[#faf3ea] border border-[#e3cbb0] text-[#996535] text-xs rounded-full flex items-center gap-1"
              >
                <span>Color: {c}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {filter.size.map(s => (
              <button
                key={s}
                onClick={() => setFilter(prev => ({ ...prev, size: prev.size.filter(x => x !== s) }))}
                className="px-2.5 py-1 bg-[#faf3ea] border border-[#e3cbb0] text-[#996535] text-xs rounded-full flex items-center gap-1"
              >
                <span>Size: {s}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            <button
              onClick={handleResetFilters}
              className="text-xs text-stone-500 hover:text-[#996535] underline ml-2"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Layout: Sidebar + Product Grid */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block shrink-0 sticky top-28">
            <FilterSidebar
              filter={filter}
              onChange={setFilter}
              onReset={handleResetFilters}
              totalCount={rugs.length}
            />
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="w-full lg:hidden mb-6">
              <FilterSidebar
                filter={filter}
                onChange={setFilter}
                onReset={handleResetFilters}
                totalCount={rugs.length}
              />
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1 w-full">
            {loading ? (
              <div className="py-24 text-center">
                <div className="inline-block w-8 h-8 border-2 border-[#996535] border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-xs text-stone-500 uppercase tracking-widest">
                  Loading Curated Rugs...
                </p>
              </div>
            ) : rugs.length === 0 ? (
              <div className="py-24 text-center bg-white rounded border border-[#ede5db] p-8">
                <h3 className="text-lg font-serif text-[#24211e] mb-2">No rugs match your current filters</h3>
                <p className="text-xs text-stone-500 mb-6">Try clearing some filters or searching with different keywords.</p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-[#996535] text-white text-xs uppercase tracking-wider font-medium rounded"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {rugs.map((rug) => (
                  <ProductCard
                    key={rug.id}
                    rug={rug}
                    onQuickView={(r) => setSelectedRug(r)}
                    onVisualizeRoom={(r) => handleOpenVisualizer(r)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 180-Day Journey of a Hand-Knotted Rug */}
      <div id="craftsmanship">
        <CraftsmanshipSection />
      </div>

      {/* Interactive Rug Size & Placement Guide */}
      <div id="size-guide">
        <RugSizeGuide onExploreSize={handleSizeExplore} />
      </div>

      {/* Artisan Spotlight */}
      <ArtisanSpotlight />

      {/* Customer Testimonials & Home Showcases */}
      <CustomerTestimonials />

      {/* Custom & Trade Studio Banner */}
      <CustomRugBanner onOpenCustomModal={() => setIsCustomModalOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Floating Concierge WhatsApp Button */}
      <a
        href="https://wa.me/911413987000?text=Hello%20HarborHomeRugs,%20I%20would%20like%20assistance%20selecting%20a%20rug."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#284935] hover:bg-[#346046] text-white p-3.5 rounded-full shadow-2xl border border-[#4c7d5e] transition-transform hover:scale-110 flex items-center gap-2 group"
        title="Chat with Rug Concierge on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-medium whitespace-nowrap">
          Rug Concierge
        </span>
      </a>

      {/* Quick View / Detail Modal */}
      <ProductModal
        rug={selectedRug}
        onClose={() => setSelectedRug(null)}
        onAddToCart={handleAddToCart}
        onOpenVisualizer={(r) => handleOpenVisualizer(r)}
      />

      {/* Interactive Room Visualizer / AR Placement Modal */}
      <RoomVisualizerModal
        isOpen={isVisualizerOpen}
        onClose={() => setIsVisualizerOpen(false)}
        initialRug={visualizerRug}
        onAddToCart={handleAddToCart}
      />

      {/* Bespoke Custom Rug Configurator Modal */}
      <CustomRugModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
      />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Secure Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Interactive Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onQuickView={(r) => setSelectedRug(r)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Interactive Instant Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectRug={(rug) => {
          setSelectedRug(rug);
          setIsSearchOpen(false);
        }}
        onSearchTag={(tag) => {
          setFilter(prev => ({ ...prev, searchQuery: tag }));
          setIsSearchOpen(false);
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}
