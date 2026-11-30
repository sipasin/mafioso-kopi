'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { COFFEE_PRODUCTS, CoffeeProduct } from '@/lib/mock-data';
import { useLanguage } from '@/lib/language-context';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CoffeeProduct[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults(COFFEE_PRODUCTS.slice(0, 4));
    } else {
      const q = query.toLowerCase();
      const filtered = COFFEE_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.region.toLowerCase().includes(q) ||
          p.originGroup.toLowerCase().includes(q) ||
          p.process.toLowerCase().includes(q) ||
          p.variety.toLowerCase().includes(q) ||
          p.tastingNotes.some((n) => n.toLowerCase().includes(q))
      );
      setResults(filtered);
    }
  }, [query]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-8 sm:pt-16 md:pt-20 px-3 sm:px-4 bg-black/80 backdrop-blur-md animate-fade-in">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div 
        className="relative w-full max-w-2xl bg-[#1E1C11] border border-[#444843] rounded-2xl shadow-2xl overflow-hidden z-10 animate-scale-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#444843] bg-[#222015]">
          <svg
            className="w-5 h-5 text-[#C9A86A] mr-3 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder={t('search_placeholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-[#E8E2D1] placeholder-[#8E928C] text-base sm:text-lg focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#8E928C] hover:text-[#E8E2D1] transition-colors rounded mr-2"
              title="Clear search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] transition-colors rounded-lg flex items-center gap-1 shrink-0"
            aria-label="Close search modal"
          >
            <span className="hidden sm:inline-block text-[11px] font-mono bg-[#373529] px-2 py-0.5 rounded text-[#C4C8C1]">ESC</span>
            <svg className="w-5 h-5 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Quick Origin Filters */}
        <div className="px-4 py-2.5 bg-[#15130A] border-b border-[#444843]/50 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
          <span className="text-[#8E928C] shrink-0 font-medium">{t('search_recent')}</span>
          {['Sumatra', 'West Java', 'Bali', 'Toraja', 'Papua', 'Washed', 'Anaerobic', 'Natural'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3 py-1 rounded-full bg-[#2C2A1F] text-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#100E06] transition-all shrink-0 font-medium text-xs active:scale-95"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] sm:max-h-[60vh] overflow-y-auto p-3 sm:p-4 divide-y divide-[#444843]/40">
          {results.length === 0 ? (
            <div className="py-12 text-center text-[#8E928C]">
              <p className="text-base font-serif text-[#E8E2D1]">{t('search_no_results')}</p>
              <p className="text-xs mt-1 text-[#8E928C]">Coba cari berdasarkan daerah terroir, proses fermentasi, atau varietas kopi.</p>
            </div>
          ) : (
            results.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.slug}`}
                onClick={onClose}
                className="py-3 flex items-center justify-between group hover:bg-[#2C2A1F]/60 px-3 rounded-xl transition-all active:scale-[0.99]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#2C2A1F] border border-[#444843] rounded-lg flex items-center justify-center text-xs font-mono text-[#C9A86A] font-bold shrink-0">
                    {product.originGroup.substring(0, 3).toUpperCase()}
                  </div>
                  <div className="truncate">
                    <h4 className="text-sm sm:text-base font-serif font-bold text-[#E8E2D1] group-hover:text-[#C9A86A] transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#8E928C] truncate">
                      {product.region} &bull; <span className="text-[#C9A86A]">{product.process}</span> &bull; {product.altitude}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <span className="text-xs sm:text-sm font-mono text-[#C9A86A] block font-bold">
                    Rp {product.price.toLocaleString('id-ID')}/kg
                  </span>
                  <span className="inline-block text-[10px] text-[#9FC69E] bg-[#1D3A25] px-1.5 py-0.5 rounded font-mono font-semibold">
                    Q-Grade {product.cupScore}
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3 bg-[#15130A] border-t border-[#444843] flex items-center justify-between text-xs text-[#8E928C]">
          <span className="hidden sm:inline-block">Gunakan <kbd className="text-[#E8E2D1] bg-[#373529] px-1.5 py-0.5 rounded font-mono">ENTER</kbd> untuk memilih</span>
          <span className="sm:hidden text-[11px]">{results.length} lot kopi ditemukan</span>
          <Link
            href="/shop"
            onClick={onClose}
            className="text-[#C9A86A] hover:underline flex items-center gap-1 font-semibold text-xs"
          >
            Lihat Semua Green Beans &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
