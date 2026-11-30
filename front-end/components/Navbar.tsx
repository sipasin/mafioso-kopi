'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';
import { useTheme } from '@/lib/theme-context';
import SearchModal from './SearchModal';
import MobileBottomNav from './MobileBottomNav';

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: t('nav_shop'), href: '/shop', badge: 'HARVEST 2026', icon: '☕' },
    { label: t('nav_origins'), href: '/origins', badge: 'TERROIR', icon: '🌋' },
    { label: t('nav_wholesale'), href: '/wholesale', badge: 'B2B LOTS', icon: '📦' },
    { label: t('nav_about'), href: '/about', badge: null, icon: '📜' },
    { label: t('nav_journal'), href: '/journal', badge: 'CUPPING', icon: '📖' },
    { label: t('nav_contact'), href: '/contact', badge: null, icon: '📍' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#15130A]/95 backdrop-blur-md border-b border-[#444843]/60 transition-colors duration-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="relative flex items-center justify-between h-20">
            
            {/* Left: Brand Logo & Typography (Anchored firmly to Far Left Corner) */}
            <div className="flex items-center shrink-0 z-10">
              <Link href="/" className="flex items-center gap-3.5 group">
                <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-[#C9A86A] shadow-md group-hover:scale-105 group-hover:border-[#E5C281] transition-all duration-300 bg-[#100E06] shrink-0">
                  <Image
                    src="/logo.png"
                    alt="Mafioso Kopi Logo"
                    fill
                    sizes="48px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-lg sm:text-xl md:text-2xl font-serif font-black tracking-[0.15em] text-[#E8E2D1] group-hover:text-[#C9A86A] transition-colors uppercase leading-none">
                    MAFIOSO
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.25em] text-[#C9A86A] block mt-1 uppercase font-semibold">
                    KOPI SYNDICATE
                  </span>
                </div>
              </Link>
            </div>

            {/* Center: Desktop Navigation Links (Centered independently, away from logo) */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 2xl:gap-10 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xs xl:text-sm font-sans tracking-wider uppercase transition-all duration-200 px-1 py-1.5 border-b-2 whitespace-nowrap ${
                      isActive
                        ? 'text-[#C9A86A] border-[#C9A86A] font-bold shadow-[0_4px_12px_-4px_rgba(201,168,106,0.5)]'
                        : 'text-[#C4C8C1] border-transparent hover:text-[#E8E2D1] hover:border-[#C9A86A]/50 font-medium'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Functional Groups (Anchored to Far Right Corner) */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0 z-10">
              
              {/* Group 1: Preferences (Language & Theme) */}
              <div className="hidden sm:flex items-center gap-2">
                {/* Language Switcher */}
                <div className="flex items-center bg-[#1E1C11] border border-[#444843]/60 rounded-lg p-0.5">
                  <button
                    onClick={() => setLang('id')}
                    className={`px-2 py-1 text-xs font-bold rounded-md transition-all flex items-center gap-1 ${
                      lang === 'id'
                        ? 'bg-[#C9A86A] text-[#100E06] shadow-xs'
                        : 'text-[#8E928C] hover:text-[#E8E2D1]'
                    }`}
                    title="Bahasa Indonesia"
                  >
                    <span className="text-[11px]">🇮🇩</span>
                    <span className="text-[11px]">ID</span>
                  </button>
                  <button
                    onClick={() => setLang('en')}
                    className={`px-2 py-1 text-xs font-bold rounded-md transition-all flex items-center gap-1 ${
                      lang === 'en'
                        ? 'bg-[#C9A86A] text-[#100E06] shadow-xs'
                        : 'text-[#8E928C] hover:text-[#E8E2D1]'
                    }`}
                    title="English"
                  >
                    <span className="text-[11px]">🇬🇧</span>
                    <span className="text-[11px]">EN</span>
                  </button>
                </div>

                {/* Theme Toggle Button */}
                <button
                  onClick={toggleTheme}
                  className="w-8 h-8 flex items-center justify-center text-[#C4C8C1] hover:text-[#C9A86A] transition-colors rounded-lg bg-[#1E1C11] border border-[#444843]/60 hover:border-[#C9A86A]/40 active:scale-95"
                  aria-label="Toggle Dark/Light Mode"
                  title={theme === 'dark' ? t('theme_light') : t('theme_dark')}
                >
                  {theme === 'dark' ? (
                    <span className="text-xs">☀️</span>
                  ) : (
                    <span className="text-xs">🌙</span>
                  )}
                </button>
              </div>

              {/* Vertical Divider 1 */}
              <div className="hidden sm:block h-5 w-px bg-[#444843]/50" />

              {/* Group 2: Tools & User Portal */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Search Modal Trigger */}
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="w-9 h-9 flex items-center justify-center text-[#C4C8C1] hover:text-[#C9A86A] hover:bg-[#2C2A1F] transition-all rounded-lg active:scale-95"
                  aria-label="Search coffee catalogue"
                  title="Search"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                {/* Customer Account Profile */}
                <Link
                  href="/customer/dashboard"
                  className="w-9 h-9 hidden sm:flex items-center justify-center text-[#C4C8C1] hover:text-[#C9A86A] hover:bg-[#2C2A1F] transition-all rounded-lg active:scale-95"
                  aria-label="Account profile and orders"
                  title={t('nav_customer_portal')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </Link>

                {/* Admin ERP Badge */}
                <Link
                  href="/admin/dashboard"
                  className="hidden xl:inline-flex items-center px-2.5 py-1 bg-[#1E1C11] border border-[#C9A86A]/40 text-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#100E06] text-[11px] font-mono font-bold tracking-wider rounded-md transition-all shadow-xs"
                  title="Admin ERP Portal"
                >
                  ERP
                </Link>

                {/* Cart Drawer Trigger */}
                <button
                  onClick={openDrawer}
                  className="relative h-9 px-3 text-[#C4C8C1] hover:text-[#C9A86A] hover:bg-[#2C2A1F] transition-all rounded-lg flex items-center gap-1.5 border border-transparent hover:border-[#444843]/40 active:scale-95"
                  aria-label={`Open shopping cart with ${itemCount} items`}
                  title="Cart"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  {itemCount > 0 && (
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[#C9A86A] text-[#100E06] rounded-full min-w-[18px]">
                      {itemCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Mobile Menu Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center text-[#C4C8C1] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] transition-colors rounded-lg ml-1 active:scale-95"
                aria-label="Toggle navigation menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Mobile & Tablet Drawer Modal */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-out Drawer Panel */}
          <div className="relative w-full max-w-sm sm:max-w-md bg-[#1E1C11] border-l border-[#444843] shadow-2xl flex flex-col h-full z-10 animate-slide-right overflow-y-auto pb-24">
            {/* Drawer Header */}
            <div className="p-4 border-b border-[#444843] bg-[#222015] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#C9A86A] bg-[#100E06]">
                  <Image
                    src="/logo.png"
                    alt="Mafioso Kopi Logo"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-sm font-serif font-black tracking-wider text-[#E8E2D1] uppercase block">
                    MAFIOSO KOPI
                  </span>
                  <span className="text-[9px] font-mono text-[#C9A86A] block">
                    SPECIALTY SYNDICATE
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] rounded-lg transition-colors"
                aria-label="Close navigation drawer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Quick Search Bar Inside Drawer */}
            <div className="p-4 border-b border-[#444843]/60 bg-[#15130A]">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#1E1C11] border border-[#444843] hover:border-[#C9A86A]/50 rounded-lg text-left text-sm text-[#8E928C] transition-all"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#C9A86A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>{t('search_placeholder')}</span>
                </span>
                <span className="text-[10px] font-mono bg-[#2C2A1F] px-1.5 py-0.5 rounded text-[#C9A86A]">
                  CARI
                </span>
              </button>
            </div>

            {/* Preferences Bar: Language & Theme */}
            <div className="p-4 border-b border-[#444843]/60 bg-[#1E1C11] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#8E928C] mr-1">Bahasa:</span>
                <button
                  onClick={() => setLang('id')}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${
                    lang === 'id'
                      ? 'bg-[#C9A86A] text-[#100E06] shadow-xs'
                      : 'bg-[#2C2A1F] text-[#C4C8C1]'
                  }`}
                >
                  🇮🇩 ID
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${
                    lang === 'en'
                      ? 'bg-[#C9A86A] text-[#100E06] shadow-xs'
                      : 'bg-[#2C2A1F] text-[#C4C8C1]'
                  }`}
                >
                  🇬🇧 EN
                </button>
              </div>

              <button
                onClick={toggleTheme}
                className="px-3 py-1.5 text-xs font-semibold bg-[#2C2A1F] text-[#E8E2D1] rounded-lg border border-[#444843]/60 hover:border-[#C9A86A]/40 flex items-center gap-1.5 transition-all"
              >
                {theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap'}
              </button>
            </div>

            {/* Primary Nav Links */}
            <div className="p-4 space-y-1">
              <div className="text-[10px] font-mono tracking-widest text-[#8E928C] uppercase mb-2">
                NAVIGASI UTAMA
              </div>
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between p-3 rounded-lg transition-all active:scale-[0.98] ${
                      isActive
                        ? 'bg-[#2C2A1F] text-[#C9A86A] font-bold border-l-4 border-[#C9A86A]'
                        : 'text-[#E8E2D1] hover:bg-[#222015] hover:text-[#C9A86A]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base">{link.icon}</span>
                      <span className="text-sm font-serif uppercase tracking-wider">
                        {link.label}
                      </span>
                    </div>
                    {link.badge && (
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#15130A] border border-[#C9A86A]/30 text-[#C9A86A]">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Portal Shortcuts & Direct Contact */}
            <div className="p-4 mt-auto border-t border-[#444843] space-y-2.5 bg-[#15130A]">
              <div className="text-[10px] font-mono tracking-widest text-[#8E928C] uppercase mb-2">
                PORTAL & LAYANAN
              </div>
              <Link
                href="/customer/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-between p-3 bg-[#2C2A1F] text-[#E8E2D1] font-semibold rounded-lg text-sm hover:bg-[#373529] transition-all"
              >
                <span className="flex items-center gap-2">
                  <span>👤</span>
                  <span>{t('nav_customer_portal')}</span>
                </span>
                <span className="text-xs text-[#8E928C]">&#8594;</span>
              </Link>
              <Link
                href="/admin/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-between p-3 bg-[#1E1C11] border border-[#C9A86A]/40 text-[#C9A86A] font-bold rounded-lg text-sm hover:bg-[#C9A86A] hover:text-[#100E06] transition-all"
              >
                <span className="flex items-center gap-2">
                  <span>⚙️</span>
                  <span>Admin ERP Dashboard</span>
                </span>
                <span className="text-xs">&#8594;</span>
              </Link>
              <a
                href="https://wa.me/6281234567890?text=Halo%20Mafioso%20Kopi,%20saya%20tertarik%20dengan%20katalog%20green%20beans%20spesialti"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1D3A25] border border-[#9FC69E]/30 text-[#9FC69E] font-bold rounded-lg text-xs hover:bg-[#264D32] transition-all"
              >
                <span>💬</span>
                <span>WhatsApp Syndicate Concierge</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Dialog */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile/Tablet Bottom Navigation Bar */}
      <MobileBottomNav
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMenuOpen={isMobileMenuOpen}
      />
    </>
  );
}
