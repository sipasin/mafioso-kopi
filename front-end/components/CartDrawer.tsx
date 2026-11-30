'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    itemCount,
    freeShippingThreshold,
    discount,
    appliedPromo,
    applyPromo,
  } = useCart();
  const { t } = useLanguage();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState('');

  // Lock background scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (isDrawerOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const amountRemaining = Math.max(0, freeShippingThreshold - subtotal);

  const discountAmount =
    typeof discount === 'number' && discount > 0 && discount < 1
      ? subtotal * discount
      : discount;

  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyPromo(promoInput.trim());
    if (success) {
      setPromoMessage('Kode promo berhasil diterapkan!');
    } else {
      setPromoMessage('Kode promo tidak valid. Coba OMERTA10 atau MAFIA50');
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex justify-end bg-black/75 backdrop-blur-sm transition-opacity duration-300">
      {/* Click outside backdrop */}
      <div 
        className="fixed inset-0" 
        onClick={closeDrawer} 
        aria-hidden="true" 
      />

      {/* Slide-out Panel */}
      <div 
        className="relative w-full max-w-sm sm:max-w-md bg-[#1E1C11] border-l border-[#444843] shadow-2xl flex flex-col h-full z-10 animate-slide-right"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        {/* Header */}
        <div className="p-4 border-b border-[#444843] bg-[#222015] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-[#C9A86A]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <h2 id="cart-drawer-title" className="text-base font-serif font-bold text-[#E8E2D1] tracking-wider uppercase">
              {t('cart_title')} ({itemCount})
            </h2>
          </div>
          <button
            onClick={closeDrawer}
            className="p-1.5 text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] transition-colors rounded-lg active:scale-95"
            aria-label="Close cart drawer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-4 py-3 bg-[#15130A] border-b border-[#444843]/60 text-xs">
          {amountRemaining > 0 ? (
            <p className="text-[#C4C8C1] mb-1.5 font-medium">
              {t('cart_shipping_away', { amount: amountRemaining.toLocaleString('id-ID') })}
            </p>
          ) : (
            <p className="text-[#9FC69E] font-semibold flex items-center gap-1.5 mb-1.5">
              <span>&#10003;</span> {t('cart_shipping_free')}
            </p>
          )}
          <div className="w-full bg-[#2C2A1F] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#C9A86A] h-full transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-[#444843]/30">
          {items.length === 0 ? (
            <div className="py-16 text-center text-[#8E928C] space-y-3">
              <svg
                className="w-12 h-12 mx-auto text-[#444843]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <p className="text-base font-serif text-[#E8E2D1]">{t('cart_empty')}</p>
              <p className="text-xs">{t('cart_empty_sub')}</p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="inline-block mt-3 px-5 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs rounded-lg hover:bg-[#E5C281] transition-all active:scale-95 shadow-md"
              >
                {t('cart_continue_shopping')}
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.weight}`} className="pt-3 first:pt-0 flex gap-3.5">
                {/* Visual Sack Thumbnail */}
                <div className="w-16 h-20 bg-[#2C2A1F] border border-[#444843] rounded-lg flex flex-col items-center justify-center text-center p-1 shrink-0">
                  <span className="text-[10px] font-mono uppercase text-[#C9A86A] font-bold block leading-tight">
                    {item.product.originGroup.substring(0, 3)}
                  </span>
                  <span className="text-[9px] text-[#8E928C] block mt-0.5 font-semibold">
                    {item.weight}
                  </span>
                  <div className="w-4 h-0.5 bg-[#C9A86A]/40 mt-1" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <Link
                      href={`/shop/${item.product.slug}`}
                      onClick={closeDrawer}
                      className="text-sm font-serif font-bold text-[#E8E2D1] hover:text-[#C9A86A] transition-colors truncate"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.product.id, item.weight)}
                      className="text-[#8E928C] hover:text-[#FFB4AB] transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <p className="text-xs text-[#8E928C] mt-0.5">
                    Kemasan: <span className="text-[#C4C8C1] font-semibold">{item.weight}</span> &bull; {item.product.process}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    {/* Stepper with comfortable touch targets */}
                    <div className="flex items-center border border-[#444843] rounded-lg bg-[#15130A] overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.weight, -1)}
                        className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] transition-colors active:scale-95"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-2.5 text-xs font-mono font-bold text-[#E8E2D1] min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.weight, 1)}
                        className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] transition-colors active:scale-95"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-[#C9A86A]">
                        Rp {(item.unitPrice * item.quantity).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Action */}
        {items.length > 0 && (
          <div className="p-4 border-t border-[#444843] bg-[#222015] space-y-3 pb-6">
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Kode Promo (e.g. OMERTA10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="flex-1 bg-[#15130A] border border-[#444843] rounded-lg px-3 py-2 text-xs text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-[#2C2A1F] text-[#C9A86A] border border-[#C9A86A]/40 rounded-lg text-xs font-bold hover:bg-[#C9A86A] hover:text-[#100E06] transition-all active:scale-95"
              >
                Gunakan
              </button>
            </form>
            {promoMessage && (
              <p className={`text-[11px] font-medium ${appliedPromo ? 'text-[#9FC69E]' : 'text-[#FFB4AB]'}`}>
                {promoMessage}
              </p>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs border-t border-[#444843]/40 pt-2">
              <div className="flex justify-between text-[#8E928C]">
                <span>{t('cart_subtotal')}</span>
                <span className="font-mono text-[#E8E2D1]">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#9FC69E]">
                  <span>Potongan Promo ({appliedPromo})</span>
                  <span className="font-mono">- Rp {Math.round(discountAmount).toLocaleString('id-ID')}</span>
                </div>
              )}
              <div className="flex justify-between text-[#8E928C]">
                <span>Ongkos Kirim</span>
                <span className="font-mono text-[#E8E2D1]">
                  {amountRemaining === 0 ? 'GRATIS' : 'Dihitung saat checkout'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#E8E2D1] pt-1.5 border-t border-[#444843]/40">
                <span>Total Estimasi</span>
                <span className="font-mono text-[#C9A86A] text-base">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="w-full py-3.5 bg-[#C9A86A] text-[#15130A] font-bold text-sm text-center rounded-xl hover:bg-[#E5C281] transition-all duration-200 block shadow-lg font-sans tracking-wide active:scale-[0.98] uppercase"
            >
              {t('cart_checkout_btn')} &rarr;
            </Link>

            <p className="text-[10px] text-center text-[#8E928C]">
              Jaminan 100% Specialty Grade &bull; Terverifikasi SCA Score
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
