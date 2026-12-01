'use client';

import React, { useState } from 'react';
import { X, ShieldCheck, Lock, CheckCircle2, Truck, CreditCard } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cartItems, formatPrice, clearCart, showToast } = useStore();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('India');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wire'>('upi');
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `HHR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlacedId(orderId);
    clearCart();
    showToast(`Order ${orderId} confirmed!`);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-sm shadow-2xl border border-[#ded5cb] overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-[#24211e] text-[#fcf9f5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#d8a868]" />
            <h3 className="text-lg font-serif font-light text-white">
              HarborHomeRugs Secure Checkout
            </h3>
          </div>
          <button
            onClick={() => {
              setOrderPlacedId(null);
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-white/10 text-stone-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlacedId ? (
          <div className="p-10 text-center space-y-5">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#996535] font-semibold">
                Order Confirmed
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif text-[#24211e] mt-1">
                Thank You{fullName ? `, ${fullName}` : ''}!
              </h4>
              <p className="text-xs font-mono text-stone-500 mt-1">
                Order Reference: <strong className="text-[#24211e]">{orderPlacedId}</strong>
              </p>
            </div>
            <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
              Our Jaipur artisan fulfillment center has received your order. You will receive loom inspection photos and white-glove tracking details shortly via WhatsApp and email.
            </p>
            <div className="pt-3">
              <button
                onClick={() => {
                  setOrderPlacedId(null);
                  onClose();
                }}
                className="px-8 py-3 bg-[#996535] text-white text-xs uppercase tracking-widest rounded hover:bg-[#b07742] transition"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-12">
            {/* Shipping & Payment Form */}
            <div className="md:col-span-7 p-6 space-y-5 border-b md:border-b-0 md:border-r border-[#ede5db]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#996535]">
                1. Delivery Address
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
              </div>

              <input
                type="text"
                placeholder="Street Address / Apartment *"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City & PIN / ZIP *"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                  required
                />
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="text-xs p-2.5 bg-[#faf7f2] border border-[#ded5cb] rounded focus:outline-none focus:border-[#996535]"
                >
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>United Arab Emirates</option>
                  <option>European Union</option>
                  <option>Australia</option>
                </select>
              </div>

              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#996535] pt-2">
                2. Payment Preference
              </h4>

              <div className="space-y-2">
                <label className={`flex items-center justify-between p-3 rounded border cursor-pointer text-xs ${paymentMethod === 'upi' ? 'border-[#996535] bg-[#faf3ea]' : 'border-[#ded5cb]'}`}>
                  <span className="flex items-center gap-2 font-medium text-[#24211e]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="accent-[#996535]"
                    />
                    Razorpay / UPI / NetBanking (India)
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold">Instant</span>
                </label>

                <label className={`flex items-center justify-between p-3 rounded border cursor-pointer text-xs ${paymentMethod === 'card' ? 'border-[#996535] bg-[#faf3ea]' : 'border-[#ded5cb]'}`}>
                  <span className="flex items-center gap-2 font-medium text-[#24211e]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#996535]"
                    />
                    <CreditCard className="w-3.5 h-3.5 text-[#996535]" />
                    International Credit / Debit Card (Stripe)
                  </span>
                </label>

                <label className={`flex items-center justify-between p-3 rounded border cursor-pointer text-xs ${paymentMethod === 'wire' ? 'border-[#996535] bg-[#faf3ea]' : 'border-[#ded5cb]'}`}>
                  <span className="flex items-center gap-2 font-medium text-[#24211e]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'wire'}
                      onChange={() => setPaymentMethod('wire')}
                      className="accent-[#996535]"
                    />
                    White-Glove Home Trial / Pay on Delivery
                  </span>
                </label>
              </div>
            </div>

            {/* Order Summary */}
            <div className="md:col-span-5 p-6 bg-[#faf7f2] flex flex-col justify-between space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#24211e] mb-4">
                  Order Summary ({cartItems.length} Items)
                </h4>

                <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-serif text-[#24211e] truncate">{item.rug.name}</div>
                        <div className="text-[10px] text-stone-500">
                          Size: {item.size} · Qty: {item.quantity}
                        </div>
                      </div>
                      <span className="font-medium text-[#24211e] shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#e5dacd] mt-4 pt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping ({country})</span>
                    <span className="text-emerald-700 font-medium">Complimentary</span>
                  </div>
                  <div className="flex justify-between text-sm font-serif pt-2 border-t border-[#e5dacd]">
                    <span className="font-medium text-[#24211e]">Total Due</span>
                    <span className="font-bold text-[#996535]">{formatPrice(subtotal)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#996535] hover:bg-[#b07742] text-white text-xs uppercase tracking-[0.2em] font-medium rounded shadow transition"
                >
                  Confirm & Place Order
                </button>
                <div className="flex items-center justify-center gap-3 text-[10px] text-stone-500">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[#996535]" /> 256-Bit Encrypted
                  </span>
                  <span className="flex items-center gap-1">
                    <Truck className="w-3 h-3 text-[#996535]" /> Insured Transit
                  </span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
