'use client';

import React from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { useLanguage } from '@/lib/language-context';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-16">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
            {t('about_badge')}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black text-[#E8E2D1] tracking-wide">
            {t('about_title')}
          </h1>
          <p className="text-sm sm:text-base text-[#8E928C] leading-relaxed">
            {t('about_subtitle')}
          </p>
        </div>

        {/* Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-sm text-[#C4C8C1] leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#E8E2D1]">
              AN UNBREAKABLE BOND WITH INDONESIAN PRODUCERS
            </h2>
            <p>
              Indonesia&apos;s coffee history stretches back centuries, yet smallholder farming families on the slopes of Mount Leuser, Mount Puntang, and the Ijen Caldera have historically carried the highest risks while receiving the lowest returns.
            </p>
            <p>
              We structured Mafioso Coffee not as a standard commercial brokerage, but as a tight-knit &ldquo;Syndicate&rdquo; where coffee growers are our primary partners. We guarantee pre-harvest financing, provide raised drying bed infrastructure, and pay quality premiums well above certified Fair Trade rates.
            </p>
            <p className="italic text-[#C9A86A] font-serif">
              &ldquo;When quality is treated with reverence, everyone at the table prospers.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#1E1C11] border-2 border-[#C9A86A]/50 rounded-2xl p-8 shadow-2xl space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#E8E2D1] border-b border-[#444843] pb-3">
              {t('about_pillar_title')}
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex gap-4">
                <span className="text-xl font-mono font-bold text-[#C9A86A]">01</span>
                <div>
                  <h4 className="text-sm font-bold text-[#E8E2D1]">Direct Origin Alliances</h4>
                  <p className="text-[#8E928C] mt-1">Zero commercial brokers. Every single sack is mapped directly to the cooperative leader and farm elevation.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xl font-mono font-bold text-[#C9A86A]">02</span>
                <div>
                  <h4 className="text-sm font-bold text-[#E8E2D1]">SCA Lab Precision</h4>
                  <p className="text-[#8E928C] mt-1">Every lot is cupped, moisture-tested (10.5%–11.5%), and defect-sorted by certified Q-Arabica Graders.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xl font-mono font-bold text-[#C9A86A]">03</span>
                <div>
                  <h4 className="text-sm font-bold text-[#E8E2D1]">Hermetic GrainPro Vaulting</h4>
                  <p className="text-[#8E928C] mt-1">Beans are sealed in high-barrier hermetic liners at origin to protect volatile aromatics and ensure zero aging.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Roastery Vault Callout */}
        <section className="bg-gradient-to-r from-[#1E1C11] via-[#222015] to-[#15130A] border border-[#C9A86A]/40 rounded-2xl p-8 md:p-12 text-center space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
            Visit Our Sensory Laboratory
          </span>
          <h2 className="text-3xl font-serif font-black text-[#E8E2D1]">
            {t('about_lab_title')}
          </h2>
          <p className="text-sm text-[#C4C8C1] max-w-2xl mx-auto leading-relaxed">
            {t('about_lab_desc')}
          </p>
          <div className="pt-2">
            <Link
              href="/wholesale"
              className="inline-block px-8 py-3.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#E5C281] transition-all"
            >
              {t('about_book_cupping')}
            </Link>
          </div>
        </section>

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
