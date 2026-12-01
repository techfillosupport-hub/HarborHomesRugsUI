'use client';

import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onProceedToCheckout }) => {
  const { cartItems, updateQuantity, removeFromCart, formatPrice, totalCartCount } = useStore();

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const whatsappMessage = encodeURIComponent(
    `Hello Harbor Home Rugs, I would like to order the following items from your store:\n\n` +
    cartItems.map(item => `• ${item.rug.name} (${item.size}) x${item.quantity} - ${formatPrice(item.price * item.quantity)}`).join('\n') +
    `\n\nTotal: ${formatPrice(subtotal)}`
  );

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
              <ShoppingBag className="w-5 h-5 text-[#996535]" />
              <h3 className="text-base font-serif font-medium text-[#24211e]">
                Your Shopping Bag ({totalCartCount})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-stone-200/60 text-stone-600 transition"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-12 h-12 text-stone-300 mb-3 stroke-[1]" />
                <h4 className="text-base font-serif text-[#24211e] mb-1">Your bag is empty</h4>
                <p className="text-xs text-stone-500 max-w-xs mb-6">
                  Explore our hand-knotted Turkish Oushak and floral medallion carpets.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#996535] text-white text-xs uppercase tracking-wider font-medium rounded hover:bg-[#b07742] transition"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div
                  key={`${item.rug.id}-${item.size}-${index}`}
                  className="flex gap-4 p-3 bg-[#faf8f5] rounded border border-[#ede5db] relative"
                >
                  <img
                    src={item.rug.images[0]}
                    alt={item.rug.name}
                    className="w-20 h-24 object-cover rounded bg-stone-200 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start pr-6">
                        <h4 className="text-xs font-serif font-medium text-[#24211e] line-clamp-1">
                          {item.rug.name}
                        </h4>
                      </div>
                      <span className="text-[11px] text-[#996535] font-medium block mt-0.5">
                        Size: {item.size}
                      </span>
                      <span className="text-xs font-semibold text-[#24211e] block mt-1">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#ded5cb] rounded bg-white">
                        <button
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-100"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-medium text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-100"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-stone-400 hover:text-rose-600 p-1 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-[#faf7f2] border-t border-[#ede5db] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-stone-900">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping:</span>
                  <span className="text-emerald-700 font-medium">Free White-Glove Delivery</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Taxes:</span>
                  <span className="text-stone-500">Included</span>
                </div>
                <div className="pt-2 border-t border-[#ede3d8] flex justify-between text-sm font-serif">
                  <span className="font-medium text-[#24211e]">Total:</span>
                  <span className="font-bold text-[#996535]">{formatPrice(subtotal)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <a
                  href={`https://wa.me/911413987000?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 bg-[#284935] hover:bg-[#346046] text-white text-xs uppercase tracking-[0.18em] font-medium rounded transition flex items-center justify-center gap-2 shadow"
                >
                  <span>Order via WhatsApp Concierge</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => {
                    onClose();
                    onProceedToCheckout?.();
                  }}
                  className="w-full py-3 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.18em] font-medium rounded transition"
                >
                  Instant Secure Checkout
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[10px] text-stone-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#996535]" /> 100% Authentic Wool
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-[#996535]" /> Insured Express Transit
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
