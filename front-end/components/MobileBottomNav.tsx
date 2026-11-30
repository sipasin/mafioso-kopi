'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';

interface MobileBottomNavProps {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

export default function MobileBottomNav({
  onOpenSearch,
  onOpenMenu,
  isMenuOpen,
}: MobileBottomNavProps) {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  const { t } = useLanguage();

  const isHome = pathname === '/';
  const isShop = pathname.startsWith('/shop');

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#15130A]/95 backdrop-blur-lg border-t border-[#444843]/60 shadow-[0_-4px_20px_rgba(0,0,0,0.4)] pb-safe transition-colors duration-200">
      <nav className="flex items-center justify-around h-16 px-2 max-w-lg mx-auto">
        {/* 1. Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all active:scale-95 ${
            isHome && !isMenuOpen
              ? 'text-[#C9A86A] font-bold'
              : 'text-[#8E928C] hover:text-[#E8E2D1]'
          }`}
          aria-label={t('nav_home')}
        >
          <svg className="w-5 h-5 mb-1" fill={isHome && !isMenuOpen ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px] tracking-wider uppercase">{t('nav_home')}</span>
        </Link>

        {/* 2. Shop / Catalog */}
        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all active:scale-95 ${
            isShop && !isMenuOpen
              ? 'text-[#C9A86A] font-bold'
              : 'text-[#8E928C] hover:text-[#E8E2D1]'
          }`}
          aria-label={t('nav_shop')}
        >
          <svg className="w-5 h-5 mb-1" fill={isShop && !isMenuOpen ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span className="text-[10px] tracking-wider uppercase">{t('nav_shop')}</span>
        </Link>

        {/* 3. Search Modal Trigger */}
        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center flex-1 py-1 text-[#8E928C] hover:text-[#E8E2D1] transition-all active:scale-95"
          aria-label="Cari Kopi"
        >
          <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-[10px] tracking-wider uppercase">Cari</span>
        </button>

        {/* 4. Cart Drawer Trigger */}
        <button
          onClick={openDrawer}
          className="relative flex flex-col items-center justify-center flex-1 py-1 text-[#8E928C] hover:text-[#E8E2D1] transition-all active:scale-95"
          aria-label={`Keranjang Belanja, ${itemCount} produk`}
        >
          <div className="relative">
            <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-2 px-1 py-0.2 text-[9px] font-mono font-bold bg-[#C9A86A] text-[#100E06] rounded-full min-w-[15px] h-[15px] flex items-center justify-center animate-pulse">
                {itemCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-wider uppercase">Troli</span>
        </button>

        {/* 5. Menu Drawer Trigger */}
        <button
          onClick={onOpenMenu}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all active:scale-95 ${
            isMenuOpen
              ? 'text-[#C9A86A] font-bold'
              : 'text-[#8E928C] hover:text-[#E8E2D1]'
          }`}
          aria-label="Buka Menu"
        >
          <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
          <span className="text-[10px] tracking-wider uppercase">Menu</span>
        </button>
      </nav>
    </div>
  );
}
