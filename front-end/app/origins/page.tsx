'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SpecimenCard from '@/components/SpecimenCard';
import { ORIGIN_DATA, COFFEE_PRODUCTS, OriginInfo } from '@/lib/mock-data';
import { useLanguage } from '@/lib/language-context';

export default function OriginsPage() {
  const { t } = useLanguage();
  const [activeOriginId, setActiveOriginId] = useState<string>('sumatra');

  const activeOrigin = ORIGIN_DATA.find((o) => o.id === activeOriginId) || ORIGIN_DATA[0];

  const originProducts = COFFEE_PRODUCTS.filter(
    (p) => p.originGroup.toLowerCase() === activeOrigin.name.toLowerCase() ||
           (activeOrigin.id === 'other-origins' && p.originGroup === 'Other Origins')
  );

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
            {t('origins_badge')}
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#E8E2D1] tracking-wide">
            {t('origins_title')}
          </h1>
          <p className="text-sm sm:text-base text-[#8E928C] leading-relaxed">
            {t('origins_subtitle')}
          </p>
        </div>

        {/* Origin Selector Pills */}
        <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
          {ORIGIN_DATA.map((origin) => (
            <button
              key={origin.id}
              onClick={() => setActiveOriginId(origin.id)}
              className={`px-5 py-3 rounded-xl text-xs md:text-sm font-mono tracking-wider transition-all duration-200 border ${
                activeOriginId === origin.id
                  ? 'bg-[#C9A86A] text-[#100E06] border-[#C9A86A] font-bold shadow-xl shadow-[#C9A86A]/20 scale-105'
                  : 'bg-[#1E1C11] text-[#C4C8C1] border-[#444843] hover:border-[#C9A86A]/50 hover:text-[#E8E2D1]'
              }`}
            >
              {origin.name}
            </button>
          ))}
        </div>

        {/* Active Origin Deep-Dive Panel */}
        <div className="bg-[#1E1C11] border-2 border-[#C9A86A]/50 rounded-2xl p-6 md:p-10 shadow-2xl space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 cols: Descriptive Terroir Story */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#C9A86A] px-2.5 py-0.5 bg-[#2C2A1F] rounded border border-[#C9A86A]/30 uppercase font-bold">
                  {activeOrigin.name} Highlands
                </span>
                <span className="text-xs font-mono text-[#8E928C]">
                  {activeOrigin.elevation}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#E8E2D1]">
                {activeOrigin.tagline}
              </h2>

              <p className="text-sm text-[#C4C8C1] leading-relaxed">
                {activeOrigin.description}
              </p>

              <div className="pt-2">
                <span className="text-xs font-mono text-[#8E928C] block mb-1">SIGNATURE FLAVOR ATTRIBUTES:</span>
                <p className="text-sm font-serif font-bold text-[#E5C281]">
                  {activeOrigin.flavorProfile}
                </p>
              </div>
            </div>

            {/* Right 5 cols: Metrics & Agronomy Card */}
            <div className="lg:col-span-5 bg-[#15130A] border border-[#444843] rounded-xl p-6 space-y-4 text-xs">
              <h4 className="font-mono text-xs uppercase text-[#C9A86A] font-bold border-b border-[#444843] pb-2">
                {t('origins_agronomy_header')}
              </h4>
              <div className="flex justify-between py-1 border-b border-[#444843]/40">
                <span className="text-[#8E928C]">{t('origins_soil_type')}:</span>
                <span className="font-mono font-bold text-[#E8E2D1]">{activeOrigin.soil}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#444843]/40">
                <span className="text-[#8E928C]">{t('origins_harvest_window')}:</span>
                <span className="font-mono font-bold text-[#9FC69E]">{activeOrigin.harvestMonths}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#444843]/40">
                <span className="text-[#8E928C]">{t('origins_varietals')}:</span>
                <span className="font-mono font-bold text-[#E8E2D1]">{activeOrigin.varieties.join(', ')}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#8E928C]">{t('product_process')}:</span>
                <span className="font-mono font-bold text-[#C9A86A]">{activeOrigin.processes.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Active Origin Green Bean Specimens */}
          <div className="pt-8 border-t border-[#444843]/60 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">
                Available Green Lots from {activeOrigin.name}
              </h3>
              <Link
                href={`/shop?origin=${activeOrigin.name.toLowerCase().replace(' ', '-')}`}
                className="text-xs font-mono text-[#C9A86A] hover:underline"
              >
                {t('origins_view_lots')}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {originProducts.map((product) => (
                <SpecimenCard key={product.id} product={product} />
              ))}
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* HARVESTING CALENDAR TIMELINE MATRIX */}
        {/* ========================================================= */}
        <section className="bg-[#1E1C11] border border-[#444843] rounded-2xl p-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
              Annual Sourcing Guide
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#E8E2D1]">
              INDONESIAN HARVEST CALENDAR
            </h3>
            <p className="text-xs text-[#8E928C]">
              Because Indonesia straddles the equator, specialty coffee is harvested throughout the entire calendar year across different island micro-climates.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-[#444843] font-mono text-[#8E928C]">
                  <th className="py-3 px-4">Territory</th>
                  <th className="py-3 px-2 text-center">JAN</th>
                  <th className="py-3 px-2 text-center">FEB</th>
                  <th className="py-3 px-2 text-center">MAR</th>
                  <th className="py-3 px-2 text-center">APR</th>
                  <th className="py-3 px-2 text-center">MAY</th>
                  <th className="py-3 px-2 text-center">JUN</th>
                  <th className="py-3 px-2 text-center">JUL</th>
                  <th className="py-3 px-2 text-center">AUG</th>
                  <th className="py-3 px-2 text-center">SEP</th>
                  <th className="py-3 px-2 text-center">OCT</th>
                  <th className="py-3 px-2 text-center">NOV</th>
                  <th className="py-3 px-2 text-center">DEC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#444843]/40 font-mono">
                <tr>
                  <td className="py-3 px-4 font-bold text-[#E8E2D1]">Sumatra (Gayo / Mandheling)</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">FLY</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">FLY</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">FLY</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#E8E2D1]">West Java (Puntang / Preanger)</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#E8E2D1]">East Java (Ijen Plateau)</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#E8E2D1]">Bali (Kintamani Volcano)</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#E8E2D1]">Toraja & Papua</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center bg-[#C9A86A]/20 text-[#C9A86A] font-bold">PEAK</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                  <td className="text-center text-[#8E928C]">&bull;</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
