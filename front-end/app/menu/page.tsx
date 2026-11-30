'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { COFFEE_PRODUCTS } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';

export default function MenuPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { addItem } = useCart();
  const { t, lang } = useLanguage();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/products').catch(() => null);
        if (res && res.ok) {
          const json = await res.json();
          if (json.data && json.data.length > 0) {
            setProducts(json.data);
            setLoading(false);
            return;
          }
        }
        // Fallback to rich mock data
        setProducts(COFFEE_PRODUCTS);
      } catch (err) {
        console.error('Failed to load menu products', err);
        setProducts(COFFEE_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const categories = [
    'All',
    'Sumatra',
    'West Java',
    'Bali & Flores',
    'Sulawesi',
    'East Java',
  ];

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter((p) => {
        const origin = (p.originGroup || p.region || '').toLowerCase();
        if (activeCategory === 'Sumatra') return origin.includes('sumatra') || origin.includes('gayo');
        if (activeCategory === 'West Java') return origin.includes('java') || origin.includes('pangalengan');
        if (activeCategory === 'Bali & Flores') return origin.includes('bali') || origin.includes('kintamani') || origin.includes('flores') || origin.includes('bajawa');
        if (activeCategory === 'Sulawesi') return origin.includes('toraja') || origin.includes('sulawesi');
        if (activeCategory === 'East Java') return origin.includes('ijen') || origin.includes('east');
        return true;
      });

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 bg-[#C9A86A]/10 text-[#C9A86A] text-xs font-mono tracking-widest uppercase rounded-full mb-3 border border-[#C9A86A]/20">
            {lang === 'id' ? 'Meja Cupping & Daftar Menu Bar' : 'Cupping Table & Bar Roster'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-[#E8E2D1] uppercase mb-3">
            {lang === 'id' ? 'Menu Biji Kopi Sindikat' : 'Syndicate Specimen Menu'}
          </h1>
          <p className="text-sm text-[#8E928C]">
            {lang === 'id'
              ? 'Micro-lot single origin, fermentasi eksperimental anaerobik, dan stok cadangan pribadi siap dikirim.'
              : 'Single-origin micro-lots, anaerobic experimental ferments, and private reserve green beans ready for dispatch.'}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#C9A86A] text-[#100E06] font-bold shadow-md shadow-[#C9A86A]/10'
                  : 'bg-[#1E1C11] text-[#8E928C] hover:text-[#E8E2D1] border border-[#444843]/60'
              }`}
            >
              {cat === 'All' ? (lang === 'id' ? 'Semua' : 'All') : cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-[#C9A86A] font-mono text-sm">
            {lang === 'id' ? 'Mengambil Data Lot Kopi...' : 'Fetching Syndicate Lot Roster...'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#1E1C11] border border-[#444843]/60 rounded-2xl p-6 flex flex-col justify-between hover:border-[#C9A86A]/50 transition-all group"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-2.5 py-1 bg-[#2C2A1F] border border-[#C9A86A]/30 text-[#C9A86A] text-[11px] font-mono font-bold rounded-lg uppercase">
                      {product.originGroup || product.region || 'Specialty'}
                    </span>
                    <span className="text-xs font-mono text-[#9FC69E] bg-[#1D3A25] px-2 py-0.5 rounded">
                      Score {product.cupScore || 87.5}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#E8E2D1] group-hover:text-[#C9A86A] transition-colors mb-2">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#8E928C] line-clamp-2 leading-relaxed mb-4">
                    {product.description || `Specialty micro-lot harvested in ${product.region || 'Indonesia'} with exceptional clarity and aroma.`}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(product.tastingNotes || ['Dark Cocoa', 'Bergamot', 'Honey']).map((note: string) => (
                      <span
                        key={note}
                        className="text-[10px] bg-[#15130A] border border-[#444843]/50 text-[#C4C8C1] px-2 py-0.5 rounded-full"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#444843]/40 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#8E928C] block">
                      {lang === 'id' ? 'Harga per kg' : 'Price per kg'}
                    </span>
                    <span className="text-sm font-mono font-bold text-[#C9A86A]">
                      Rp {Number(product.price || 185000).toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/shop/${product.slug || 'aceh-gayo-anaerobic-natural'}`}
                      className="px-3 py-2 bg-[#2C2A1F] hover:bg-[#383526] text-[#E8E2D1] text-xs rounded-xl font-medium transition-colors"
                    >
                      {t('product_dossier')}
                    </Link>
                    <button
                      onClick={() => {
                        addItem(product, '1kg', 1);
                      }}
                      className="px-3.5 py-2 bg-[#C9A86A] hover:bg-[#D8B97B] text-[#100E06] text-xs font-bold rounded-xl transition-all shadow-md"
                    >
                      + {t('product_add')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
