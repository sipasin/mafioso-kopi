'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SpecimenCard from '@/components/SpecimenCard';
import { COFFEE_PRODUCTS, CoffeeProduct } from '@/lib/mock-data';
import { useLanguage } from '@/lib/language-context';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialOrigin = searchParams.get('origin') || 'all';
  const initialProcess = searchParams.get('process') || 'all';
  const initialSort = searchParams.get('sort') || 'featured';

  const { t, lang } = useLanguage();

  // Filters State
  const [selectedOrigin, setSelectedOrigin] = useState<string>(initialOrigin);
  const [selectedProcess, setSelectedProcess] = useState<string>(initialProcess);
  const [selectedRoast, setSelectedRoast] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>(initialSort);

  // Origins based on 5 PRD groups
  const originGroups = [
    { label: t('filter_all'), value: 'all' },
    { label: t('filter_sumatra'), value: 'Sumatra' },
    { label: t('filter_west_java'), value: 'West Java' },
    { label: t('filter_east_java'), value: 'East Java' },
    { label: t('filter_bali'), value: 'Bali' },
    { label: t('filter_sulawesi'), value: 'Other Origins' },
  ];

  const processOptions = [
    { label: t('filter_process'), value: 'all' },
    { label: 'Fully Washed', value: 'Washed' },
    { label: 'Sun-Dried Natural', value: 'Natural' },
    { label: 'Honey / Miel', value: 'Honey' },
    { label: 'Anaerobic Ferment', value: 'Anaerobic' },
    { label: 'Giling Basah (Wet Hulled)', value: 'Wet Hulled' },
  ];

  const roastOptions = [
    { label: lang === 'id' ? 'Semua Profil Sangrai' : 'All Roast Levels', value: 'all' },
    { label: 'Light (Filter & Cupping)', value: 'Light' },
    { label: 'Medium (Omni Roast)', value: 'Medium' },
    { label: 'Medium-Dark (Espresso)', value: 'Medium-Dark' },
    { label: 'Dark (Traditional)', value: 'Dark' },
  ];

  // Filtering & Sorting logic
  const filteredProducts = useMemo(() => {
    return COFFEE_PRODUCTS.filter((product) => {
      // Origin
      if (selectedOrigin !== 'all' && product.originGroup.toLowerCase() !== selectedOrigin.toLowerCase()) {
        return false;
      }
      // Process
      if (selectedProcess !== 'all') {
        const pVal = selectedProcess.toLowerCase().replace('-', ' ');
        if (product.process.toLowerCase() !== pVal) return false;
      }
      // Roast
      if (selectedRoast !== 'all' && product.roastLevel !== selectedRoast) {
        return false;
      }
      // Stock
      if (inStockOnly && product.stockStatus === 'Out of Stock') {
        return false;
      }
      // Price
      if (product.price > maxPrice) {
        return false;
      }
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.region.toLowerCase().includes(q) ||
          product.variety.toLowerCase().includes(q) ||
          product.tastingNotes.some((n) => n.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'score') return b.cupScore - a.cupScore;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      return 0; // Default featured
    });
  }, [selectedOrigin, selectedProcess, selectedRoast, inStockOnly, maxPrice, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedOrigin('all');
    setSelectedProcess('all');
    setSelectedRoast('all');
    setInStockOnly(false);
    setMaxPrice(200000);
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedOrigin !== 'all' ||
    selectedProcess !== 'all' ||
    selectedRoast !== 'all' ||
    inStockOnly ||
    maxPrice < 200000 ||
    searchQuery !== '';

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8E928C] mb-6">
          <Link href="/" className="hover:text-[#E8E2D1] transition-colors">{lang === 'id' ? 'Beranda' : 'Home'}</Link>
          <span>/</span>
          <span className="text-[#C9A86A]">{t('nav_shop')}</span>
        </nav>

        {/* Page Title & Catalog Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-[#444843]/60 mb-8 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
              {lang === 'id' ? 'Katalog Biji Kopi Hijau Nusantara' : 'Archipelago Green Coffee Catalog'}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#E8E2D1] mt-1">
              {t('shop_title')}
            </h1>
            <p className="text-sm text-[#8E928C] mt-2 max-w-2xl">
              {t('shop_subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[#8E928C]">
              {lang === 'id' 
                ? `Menampilkan ${filteredProducts.length} dari ${COFFEE_PRODUCTS.length} lot`
                : `Showing ${filteredProducts.length} of ${COFFEE_PRODUCTS.length} lots`}
            </span>
          </div>
        </div>

        {/* Filter Bar & Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* ========================================= */}
          {/* LEFT SIDEBAR: FILTERS */}
          {/* ========================================= */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-5 space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#444843]">
                <h3 className="text-sm font-serif font-bold text-[#E8E2D1] uppercase tracking-wider">
                  {lang === 'id' ? 'Filter Lot' : 'Filters'}
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-mono text-[#FFB4AB] hover:underline"
                  >
                    {t('filter_reset')}
                  </button>
                )}
              </div>

              {/* Search Within Catalog */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#C9A86A] block uppercase">
                  {lang === 'id' ? 'Cari Biji Kopi' : 'Search Beans'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder={t('search_placeholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-xs text-[#E8E2D1] placeholder-[#8E928C] focus:border-[#C9A86A] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-2 text-[#8E928C] hover:text-[#E8E2D1]"
                    >
                      &times;
                    </button>
                  )}
                </div>
              </div>

              {/* Origin Group Filter */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#C9A86A] block uppercase">
                  {lang === 'id' ? 'Asal Terroir' : 'Origin Group'}
                </label>
                <div className="space-y-1.5">
                  {originGroups.map((grp) => (
                    <label
                      key={grp.value}
                      className="flex items-center gap-2.5 text-xs text-[#C4C8C1] hover:text-[#E8E2D1] cursor-pointer py-0.5"
                    >
                      <input
                        type="radio"
                        name="originGroup"
                        checked={selectedOrigin === grp.value}
                        onChange={() => setSelectedOrigin(grp.value)}
                        className="accent-[#C9A86A]"
                      />
                      <span>{grp.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Process Filter */}
              <div className="space-y-2 pt-2 border-t border-[#444843]/50">
                <label className="text-xs font-mono text-[#C9A86A] block uppercase">
                  {lang === 'id' ? 'Proses Pascapanen' : 'Process Method'}
                </label>
                <div className="space-y-1.5">
                  {processOptions.map((proc) => (
                    <label
                      key={proc.value}
                      className="flex items-center gap-2.5 text-xs text-[#C4C8C1] hover:text-[#E8E2D1] cursor-pointer py-0.5"
                    >
                      <input
                        type="radio"
                        name="process"
                        checked={selectedProcess === proc.value}
                        onChange={() => setSelectedProcess(proc.value)}
                        className="accent-[#C9A86A]"
                      />
                      <span>{proc.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Roast Level / Grade */}
              <div className="space-y-2 pt-2 border-t border-[#444843]/50">
                <label className="text-xs font-mono text-[#C9A86A] block uppercase">
                  {t('filter_roast')}
                </label>
                <div className="space-y-1.5">
                  {roastOptions.map((roast) => (
                    <label
                      key={roast.value}
                      className="flex items-center gap-2.5 text-xs text-[#C4C8C1] hover:text-[#E8E2D1] cursor-pointer py-0.5"
                    >
                      <input
                        type="radio"
                        name="roast"
                        checked={selectedRoast === roast.value}
                        onChange={() => setSelectedRoast(roast.value)}
                        className="accent-[#C9A86A]"
                      />
                      <span>{roast.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-2 pt-2 border-t border-[#444843]/50">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-mono text-[#C9A86A] uppercase">{t('filter_max_price')}</label>
                  <span className="font-mono text-[#E8E2D1]">Rp {maxPrice.toLocaleString('id-ID')}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="200000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#C9A86A] bg-[#15130A]"
                />
              </div>

              {/* In Stock Only Checkbox */}
              <div className="pt-2 border-t border-[#444843]/50">
                <label className="flex items-center gap-2 text-xs text-[#C4C8C1] hover:text-[#E8E2D1] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-[#C9A86A] rounded"
                  />
                  <span>{t('filter_in_stock')}</span>
                </label>
              </div>

            </div>
          </aside>

          {/* ========================================= */}
          {/* MAIN PRODUCT GRID & CONTROLS */}
          {/* ========================================= */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Top Controls: Sorting & Filter summary */}
            <div className="bg-[#1E1C11] border border-[#444843] rounded-lg p-3 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-[#8E928C]">{t('filter_active')}:</span>
                <span className="text-xs font-mono px-2 py-0.5 bg-[#2C2A1F] text-[#C9A86A] rounded border border-[#C9A86A]/30">
                  {lang === 'id' ? 'Asal' : 'Origin'}: {selectedOrigin}
                </span>
                {selectedProcess !== 'all' && (
                  <span className="text-xs font-mono px-2 py-0.5 bg-[#2C2A1F] text-[#9FC69E] rounded border border-[#9FC69E]/30">
                    {lang === 'id' ? 'Proses' : 'Process'}: {selectedProcess}
                  </span>
                )}
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <label className="text-xs text-[#8E928C] shrink-0 font-mono">{lang === 'id' ? 'Urutkan:' : 'Sort by:'}</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#15130A] border border-[#444843] rounded px-3 py-1.5 text-xs text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                >
                  <option value="featured">{t('sort_featured')}</option>
                  <option value="score">{t('sort_cup_score')}</option>
                  <option value="price-asc">{t('sort_price_low')}</option>
                  <option value="price-desc">{t('sort_price_high')}</option>
                  <option value="newest">{t('sort_newest')}</option>
                  <option value="bestseller">{t('sort_bestseller')}</option>
                </select>
              </div>
            </div>

            {/* Specimen Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 bg-[#1E1C11] border border-[#444843] rounded-xl text-center p-8 space-y-4">
                <svg className="w-12 h-12 mx-auto text-[#444843]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">
                  {t('search_no_results')}
                </h3>
                <p className="text-xs text-[#8E928C] max-w-md mx-auto">
                  {lang === 'id'
                    ? 'Coba hapus beberapa parameter filter atau cari asal dan proses pascapanen alternatif.'
                    : 'Try clearing some filter parameters or searching for alternative origins and processing methods.'}
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs rounded hover:bg-[#E5C281] transition-colors"
                >
                  {t('filter_reset')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <SpecimenCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {filteredProducts.length > 0 && (
              <div className="pt-8 border-t border-[#444843]/50 flex items-center justify-between text-xs text-[#8E928C]">
                <span>
                  {lang === 'id' 
                    ? `Menampilkan 1 – ${filteredProducts.length} dari ${filteredProducts.length} hasil`
                    : `Showing 1 – ${filteredProducts.length} of ${filteredProducts.length} results`}
                </span>
                <div className="flex items-center gap-1.5">
                  <button className="px-3 py-1.5 rounded bg-[#1E1C11] border border-[#444843] text-[#8E928C] cursor-not-allowed">
                    {lang === 'id' ? 'Sebelumnya' : 'Prev'}
                  </button>
                  <button className="px-3 py-1.5 rounded bg-[#C9A86A] text-[#100E06] font-bold">
                    1
                  </button>
                  <button className="px-3 py-1.5 rounded bg-[#1E1C11] border border-[#444843] text-[#8E928C] cursor-not-allowed">
                    {lang === 'id' ? 'Selanjutnya' : 'Next'}
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#15130A] flex items-center justify-center text-[#C9A86A]">Loading Syndicate Catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
