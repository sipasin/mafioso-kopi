'use client';

import React from 'react';
import Link from 'next/link';
import { CoffeeProduct } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';

interface SpecimenCardProps {
  product: CoffeeProduct;
}

export default function SpecimenCard({ product }: SpecimenCardProps) {
  const { addItem } = useCart();
  const { t } = useLanguage();

  const getProcessColor = (process: string) => {
    switch (process) {
      case 'Washed': return 'bg-[#1E3A2F] text-[#9FC69E] border-[#305943]';
      case 'Natural': return 'bg-[#432A1C] text-[#E5C281] border-[#66432E]';
      case 'Honey': return 'bg-[#4D3817] text-[#F3E5C8] border-[#735424]';
      case 'Anaerobic': return 'bg-[#3A1E2F] text-[#F2B6D6] border-[#5E304C]';
      case 'Wet Hulled': return 'bg-[#293241] text-[#B6C6F2] border-[#3D4C66]';
      default: return 'bg-[#2C2A1F] text-[#C9A86A] border-[#444843]';
    }
  };

  return (
    <div className="group bg-[#1E1C11] border border-[#444843]/70 hover:border-[#C9A86A] rounded-lg overflow-hidden transition-all duration-300 flex flex-col hover:shadow-xl hover:shadow-[#C9A86A]/5">
      {/* Top Banner & Badges */}
      <div className="relative p-4 pb-2 bg-[#222015] border-b border-[#444843]/40 flex items-center justify-between">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-mono tracking-widest font-bold uppercase px-2 py-0.5 bg-[#15130A] text-[#C9A86A] border border-[#C9A86A]/30 rounded">
            {product.originGroup}
          </span>
          <span className={`text-[10px] font-mono tracking-wider px-2 py-0.5 border rounded ${getProcessColor(product.process)}`}>
            {product.process}
          </span>
        </div>

        {product.stockStatus === 'Low Stock' && (
          <span className="text-[10px] font-mono text-[#E5C281] bg-[#493A19] px-2 py-0.5 rounded border border-[#E5C281]/30">
            {t('product_low_stock')}
          </span>
        )}
      </div>

      {/* Visual Sack & Packaging Stage */}
      <div className="relative p-6 bg-gradient-to-b from-[#222015] to-[#1E1C11] flex items-center justify-center min-h-[190px] group-hover:scale-[1.02] transition-transform duration-300">
        {/* Decorative Jute Texture Mockup */}
        <div className="w-28 h-36 bg-[#2C2A1F] border-2 border-[#C9A86A]/60 rounded-md shadow-2xl flex flex-col items-center justify-between p-2.5 relative overflow-hidden">
          {/* Top Stitch line */}
          <div className="w-full border-t border-dashed border-[#C9A86A]/70" />
          
          <div className="text-center my-auto">
            <span className="text-[8px] font-mono tracking-widest text-[#8E928C] block uppercase">
              LOT 2026-ID
            </span>
            <span className="text-xs font-serif font-black text-[#E8E2D1] tracking-wider block mt-0.5 leading-tight">
              {product.name.split(' ')[0]}
            </span>
            <span className="text-[9px] font-mono text-[#C9A86A] block mt-1">
              {product.cupScore} PTS
            </span>
          </div>

          <div className="w-full text-center border-t border-[#444843] pt-1">
            <span className="text-[8px] font-mono text-[#BFC9BE] uppercase">
              100% ARABICA
            </span>
          </div>
        </div>

        {/* Floating Cup Score Seal */}
        <div className="absolute bottom-3 right-4 bg-[#15130A]/90 border border-[#C9A86A] px-2 py-1 rounded shadow-md text-center">
          <span className="text-[9px] font-mono text-[#8E928C] block leading-none">{t('product_cup_score')}</span>
          <span className="text-xs font-mono font-black text-[#C9A86A] block mt-0.5">{product.cupScore}</span>
        </div>
      </div>

      {/* Body Information */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-[#8E928C] mb-1">
            <span>{product.region}</span>
            <span>{product.altitude}</span>
          </div>

          <Link href={`/shop/${product.slug}`} className="block group-hover:text-[#C9A86A] transition-colors">
            <h3 className="text-base font-serif font-bold text-[#E8E2D1] leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Star Rating */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex text-[#C9A86A] text-xs">
              {'★'.repeat(5)}
            </div>
            <span className="text-[11px] text-[#8E928C]">
              ({product.reviewCount})
            </span>
          </div>

          {/* Tasting Notes */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {product.tastingNotes.slice(0, 3).map((note) => (
              <span
                key={note}
                className="text-[11px] px-2 py-0.5 bg-[#2C2A1F] text-[#C4C8C1] border border-[#444843]/60 rounded-full"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-[#444843]/50 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#8E928C] block">{t('product_start_from')}</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm md:text-base font-mono font-bold text-[#C9A86A]">
                Rp {product.price.toLocaleString('id-ID')}
              </span>
              <span className="text-[10px] text-[#8E928C]">/kg</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/shop/${product.slug}`}
              className="p-2 border border-[#444843] hover:border-[#C9A86A] text-[#C4C8C1] hover:text-[#E8E2D1] rounded transition-colors"
              title={t('product_view_details')}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </Link>
            <button
              onClick={() => addItem(product, '1kg', 1)}
              className="px-3 py-2 bg-[#C9A86A] text-[#100E06] hover:bg-[#E5C281] font-bold text-xs rounded transition-colors flex items-center gap-1"
            >
              <span>{t('product_add_to_cart')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
