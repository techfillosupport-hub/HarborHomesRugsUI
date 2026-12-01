'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Rug } from '../types/rug';
import { MOCK_RUGS } from '../data/rugs';
import { CheckCircle2, X } from 'lucide-react';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface CartItem {
  rug: Rug;
  size: string;
  price: number;
  quantity: number;
}

interface StoreContextType {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (amountInr: number) => string;
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  wishlistRugs: Rug[];
  cartItems: CartItem[];
  addToCart: (rug: Rug, size: string, price: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  totalCartCount: number;
  showToast: (msg: string) => void;
}

const CURRENCY_RATES: Record<CurrencyCode, { rate: number; locale: string; symbol: string }> = {
  INR: { rate: 1, locale: 'en-IN', symbol: '₹' },
  USD: { rate: 0.012, locale: 'en-US', symbol: '$' },
  EUR: { rate: 0.011, locale: 'de-DE', symbol: '€' },
  GBP: { rate: 0.0094, locale: 'en-GB', symbol: '£' },
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [wishlistIds, setWishlistIds] = useState<string[]>(['hhr-001', 'hhr-002']);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      rug: MOCK_RUGS[0],
      size: "8' x 10'",
      price: MOCK_RUGS[0].sizes[2]?.price || 98000,
      quantity: 1
    }
  ]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(prev => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    try {
      const savedWish = localStorage.getItem('hhr_wishlist');
      if (savedWish) setWishlistIds(JSON.parse(savedWish));
      const savedCurr = localStorage.getItem('hhr_currency') as CurrencyCode;
      if (savedCurr && CURRENCY_RATES[savedCurr]) setCurrency(savedCurr);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSetCurrency = (c: CurrencyCode) => {
    setCurrency(c);
    showToast(`Prices updated to ${c} (${CURRENCY_RATES[c].symbol})`);
    try {
      localStorage.setItem('hhr_currency', c);
    } catch {}
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds(prev => {
      const removing = prev.includes(id);
      const next = removing ? prev.filter(item => item !== id) : [...prev, id];
      showToast(removing ? 'Removed from Saved Favorites' : 'Saved to Your Favorites ♥');
      try {
        localStorage.setItem('hhr_wishlist', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const isWishlisted = (id: string) => wishlistIds.includes(id);

  const wishlistRugs = MOCK_RUGS.filter(r => wishlistIds.includes(r.id));

  const formatPrice = (amountInr: number) => {
    const config = CURRENCY_RATES[currency];
    const converted = Math.round(amountInr * config.rate);
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    }).format(converted);
  };

  const addToCart = (rug: Rug, size: string, price: number) => {
    setCartItems(prev => {
      const idx = prev.findIndex(item => item.rug.id === rug.id && item.size === size);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx].quantity += 1;
        return copy;
      }
      return [...prev, { rug, size, price, quantity: 1 }];
    });
    showToast(`Added "${rug.name}" (${size}) to your bag`);
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setCartItems(prev => {
      const copy = [...prev];
      copy[index].quantity = quantity;
      return copy;
    });
  };

  const removeFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    showToast('Item removed from shopping bag');
  };

  const clearCart = () => setCartItems([]);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        currency,
        setCurrency: handleSetCurrency,
        formatPrice,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        wishlistRugs,
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalCartCount,
        showToast
      }}
    >
      {children}

      {/* Floating Luxury Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-slide-up">
          <div className="bg-[#24211e] text-[#fcf9f5] px-5 py-3 rounded-sm shadow-2xl border border-[#5c4f42] flex items-center gap-3 text-xs tracking-wide">
            <CheckCircle2 className="w-4 h-4 text-[#d8a868] shrink-0" />
            <span>{toastMsg}</span>
            <button
              onClick={() => setToastMsg(null)}
              className="text-stone-400 hover:text-white ml-2"
              aria-label="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
