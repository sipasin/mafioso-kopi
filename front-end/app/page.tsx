'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SpecimenCard from '@/components/SpecimenCard';
import CoffeeProcessTabs from '@/components/CoffeeProcessTabs';
import TraceabilityTimeline from '@/components/TraceabilityTimeline';
import { COFFEE_PRODUCTS, JOURNAL_ARTICLES } from '@/lib/mock-data';
import { useLanguage } from '@/lib/language-context';

export default function HomePage() {
  const { t } = useLanguage();
  const featuredCoffees = COFFEE_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = COFFEE_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO SECTION (Cinematic Dark Roastery & Mafia Reserve) */}
        {/* ========================================================= */}
        <section className="relative min-h-[85vh] flex items-center justify-center bg-gradient-to-b from-[#100E06] via-[#15130A] to-[#1E1C11] overflow-hidden border-b border-[#444843]/60">
          {/* Subtle Background Lighting & Texture */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,168,106,0.12),transparent_70%)] pointer-events-none" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A86A]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2B1D14]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Headline & Value Prop */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                {/* Syndicate Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E1C11] border border-[#C9A86A]/50 text-xs font-mono text-[#C9A86A]">
                  <span className="w-2 h-2 rounded-full bg-[#C9A86A] animate-pulse" />
                  <span>{t('hero_badge')}</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-black tracking-tight text-[#E8E2D1] leading-[1.08]">
                  {t('hero_title_1')} <br className="hidden sm:inline" />
                  <span className="gold-gradient-text">{t('hero_title_2')}</span>
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-[#C4C8C1] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  {t('hero_subtitle')}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/shop"
                    className="w-full sm:w-auto px-8 py-4 bg-[#C9A86A] text-[#100E06] font-bold text-sm uppercase tracking-widest rounded hover:bg-[#E5C281] transition-all duration-200 shadow-lg hover:shadow-[#C9A86A]/25 text-center font-sans"
                  >
                    {t('hero_cta_shop')} &rarr;
                  </Link>
                  <Link
                    href="/menu"
                    className="w-full sm:w-auto px-8 py-4 bg-[#2C2A1F] text-[#C9A86A] border border-[#C9A86A]/60 hover:bg-[#C9A86A] hover:text-[#100E06] font-bold text-sm uppercase tracking-widest rounded transition-all text-center font-sans"
                  >
                    {t('nav_menu')}
                  </Link>
                  <Link
                    href="/about"
                    className="w-full sm:w-auto px-8 py-4 bg-[#1E1C11] text-[#E8E2D1] border border-[#444843] hover:border-[#C9A86A] hover:text-[#C9A86A] font-bold text-sm uppercase tracking-widest rounded transition-colors text-center font-sans"
                  >
                    {t('hero_cta_story')}
                  </Link>
                </div>

                {/* Quick Trust Statistics */}
                <div className="pt-8 border-t border-[#444843]/50 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
                  <div>
                    <span className="text-xl sm:text-2xl font-mono font-black text-[#C9A86A]">84+</span>
                    <span className="text-[11px] text-[#8E928C] block">{t('stat_sca')}</span>
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-mono font-black text-[#C9A86A]">100%</span>
                    <span className="text-[11px] text-[#8E928C] block">{t('stat_direct')}</span>
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-mono font-black text-[#C9A86A]">50+ T</span>
                    <span className="text-[11px] text-[#8E928C] block">{t('stat_capacity')}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Mafioso Coffee Emblem & Specimen Showcase */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md">
                  {/* Decorative Frame */}
                  <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#C9A86A]/40 to-[#2B1D14] blur-sm opacity-70" />
                  
                  <div className="relative bg-[#1E1C11] border-2 border-[#C9A86A]/60 rounded-xl overflow-hidden shadow-2xl p-6 text-center space-y-5">
                    {/* Official Mafioso Mascot Illustration Box */}
                    <div className="w-full h-72 bg-gradient-to-b from-[#2C2A1F] to-[#15130A] border border-[#444843] rounded-lg flex flex-col items-center justify-center p-6 relative overflow-hidden">
                      <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-[#C9A86A] shadow-xl mb-3 bg-[#100E06]">
                        <Image
                          src="/logo.png"
                          alt="Mafioso Coffee Emblem"
                          fill
                          sizes="144px"
                          className="object-cover"
                          priority
                        />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
                        OMERTÀ RESERVE SPECIMEN
                      </span>
                      <span className="text-lg font-serif font-black text-[#E8E2D1] mt-0.5">
                        SUMATRA ACEH GAYO
                      </span>
                      <span className="text-[11px] text-[#8E928C] font-mono">
                        Pantang Musara Estate &bull; 1,600 MASL
                      </span>
                    </div>

                    {/* Specimen Live Status Card */}
                    <div className="bg-[#15130A] border border-[#444843] rounded-lg p-3 flex items-center justify-between text-left text-xs">
                      <div>
                        <span className="text-[10px] text-[#8E928C] block uppercase font-mono">Lot Moisture</span>
                        <span className="font-mono font-bold text-[#E8E2D1]">11.2% &bull; Screen 17/18</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-[#8E928C] block uppercase font-mono">Q-Score</span>
                        <span className="font-mono font-black text-[#C9A86A]">86.5 PTS</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. VALUE PROPOSITION PILLARS BAR */}
        {/* ========================================================= */}
        <section className="bg-[#100E06] border-b border-[#444843]/60 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
              
              <div className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#15130A] border border-[#444843]/40 hover:border-[#C9A86A]/40 transition-colors">
                <div className="w-10 h-10 rounded bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0 font-bold text-lg">
                  ★
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#E8E2D1]">{t('pillar_1_title')}</h4>
                  <p className="text-xs text-[#8E928C]">{t('pillar_1_desc')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#15130A] border border-[#444843]/40 hover:border-[#C9A86A]/40 transition-colors">
                <div className="w-10 h-10 rounded bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0 font-bold text-lg">
                  ◈
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#E8E2D1]">{t('pillar_2_title')}</h4>
                  <p className="text-xs text-[#8E928C]">{t('pillar_2_desc')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#15130A] border border-[#444843]/40 hover:border-[#C9A86A]/40 transition-colors">
                <div className="w-10 h-10 rounded bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0 font-bold text-lg">
                  ▲
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#E8E2D1]">{t('pillar_3_title')}</h4>
                  <p className="text-xs text-[#8E928C]">{t('pillar_3_desc')}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-lg bg-[#15130A] border border-[#444843]/40 hover:border-[#C9A86A]/40 transition-colors">
                <div className="w-10 h-10 rounded bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0 font-bold text-lg">
                  ⚖
                </div>
                <div>
                  <h4 className="text-sm font-serif font-bold text-[#E8E2D1]">{t('pillar_4_title')}</h4>
                  <p className="text-xs text-[#8E928C]">{t('pillar_4_desc')}</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. FEATURED COFFEE SPECIMEN SECTION */}
        {/* ========================================================= */}
        <section className="py-20 bg-[#15130A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  {t('featured_tag')}
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-black text-[#E8E2D1] tracking-wide mt-1">
                  {t('featured_title')}
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#C9A86A] hover:text-[#E5C281] flex items-center gap-1.5"
              >
                <span>{t('featured_view_all')}</span>
                <span>&rarr;</span>
              </Link>
            </div>

            {/* Specimen Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredCoffees.map((product) => (
                <SpecimenCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. "FROM FARM TO YOUR CUP" STORYTELLING SECTION */}
        {/* ========================================================= */}
        <section className="py-20 bg-[#100E06] border-t border-[#444843]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left: Atmospheric Storytelling Visual */}
              <div className="lg:col-span-5">
                <div className="bg-[#1E1C11] border border-[#C9A86A]/40 rounded-xl p-8 space-y-6 relative overflow-hidden shadow-2xl">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] block">
                      Direct Farm Alliances
                    </span>
                    <h3 className="text-2xl font-serif font-black text-[#E8E2D1]">
                      INDONESIAN HIGHLANDS
                    </h3>
                  </div>

                  <p className="text-sm text-[#8E928C] leading-relaxed">
                    By bypassing unnecessary broker tiers, we empower smallholder cooperatives with direct financing, quality fermentation equipment, and transparent pricing.
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#444843]">
                    <div className="bg-[#15130A] p-3 rounded border border-[#444843]/50">
                      <span className="text-[10px] font-mono text-[#8E928C] block uppercase">Estates</span>
                      <span className="text-base font-serif font-bold text-[#C9A86A]">25+ Micro-farms</span>
                    </div>
                    <div className="bg-[#15130A] p-3 rounded border border-[#444843]/50">
                      <span className="text-[10px] font-mono text-[#8E928C] block uppercase">Elevation</span>
                      <span className="text-base font-serif font-bold text-[#C9A86A]">Up to 2,100 M</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Narrative Copy */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  {t('story_badge')}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#E8E2D1] leading-tight">
                  {t('story_title_1')} <br />
                  <span className="text-[#C4C8C1] font-normal">{t('story_title_2')}</span>
                </h2>

                <p className="text-sm sm:text-base text-[#C4C8C1] leading-relaxed">
                  {t('story_p1')}
                </p>

                <p className="text-sm sm:text-base text-[#8E928C] leading-relaxed">
                  {t('story_p2')}
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/about"
                    className="px-6 py-3 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#E5C281] transition-colors"
                  >
                    {t('story_cta_journey')} &rarr;
                  </Link>
                  <Link
                    href="/origins"
                    className="px-6 py-3 bg-[#1E1C11] border border-[#444843] text-[#E8E2D1] hover:border-[#C9A86A] hover:text-[#C9A86A] font-bold text-xs uppercase tracking-wider rounded transition-colors"
                  >
                    {t('story_cta_origins')}
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. COFFEE PROCESS INTERACTIVE TABS */}
        {/* ========================================================= */}
        <CoffeeProcessTabs />

        {/* ========================================================= */}
        {/* 6. BEST SELLER SHOWCASE */}
        {/* ========================================================= */}
        <section className="py-20 bg-[#100E06] border-t border-[#444843]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  Top Roastery Choices
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-black text-[#E8E2D1] tracking-wide mt-1">
                  {t('best_sellers_title')}
                </h2>
              </div>
              <Link
                href="/shop?sort=bestseller"
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#C9A86A] hover:text-[#E5C281] flex items-center gap-1.5"
              >
                <span>{t('featured_view_all')}</span>
                <span>&rarr;</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <SpecimenCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. TRACEABILITY TIMELINE */}
        {/* ========================================================= */}
        <TraceabilityTimeline />

        {/* ========================================================= */}
        {/* 8. WHOLESALE & B2B PARTNERSHIP CALLOUT */}
        {/* ========================================================= */}
        <section className="py-20 bg-gradient-to-r from-[#1E1C11] via-[#222015] to-[#15130A] border-t border-b border-[#C9A86A]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
              B2B Specialty Supply
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#E8E2D1]">
              LET&apos;S GROW TOGETHER
            </h2>
            <p className="text-sm sm:text-base text-[#C4C8C1] max-w-2xl mx-auto leading-relaxed">
              We supply commercial roasteries, specialty coffee shops, and international distributors with customized bag sizing, volume discounts, and guaranteed batch consistency.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/wholesale"
                className="px-8 py-4 bg-[#C9A86A] text-[#100E06] font-bold text-sm uppercase tracking-widest rounded hover:bg-[#E5C281] transition-all shadow-lg"
              >
                SUBMIT WHOLESALE INQUIRY &rarr;
              </Link>
              <Link
                href="/wholesale#sample"
                className="px-8 py-4 bg-[#15130A] border border-[#444843] text-[#E8E2D1] hover:border-[#C9A86A] hover:text-[#C9A86A] font-bold text-sm uppercase tracking-widest rounded transition-colors"
              >
                REQUEST SAMPLE SET
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. JOURNAL & COFFEE GUIDES PREVIEW */}
        {/* ========================================================= */}
        <section className="py-20 bg-[#15130A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  Syndicate Dispatches
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-black text-[#E8E2D1] tracking-wide mt-1">
                  COFFEE JOURNAL
                </h2>
              </div>
              <Link
                href="/journal"
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#C9A86A] hover:text-[#E5C281] flex items-center gap-1.5"
              >
                <span>READ ALL ARTICLES</span>
                <span>&rarr;</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {JOURNAL_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  className="bg-[#1E1C11] border border-[#444843]/60 hover:border-[#C9A86A] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 group"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs text-[#8E928C]">
                      <span className="px-2 py-0.5 bg-[#2C2A1F] text-[#C9A86A] border border-[#C9A86A]/30 rounded font-mono uppercase">
                        {article.category}
                      </span>
                      <span>{article.readTime}</span>
                    </div>

                    <Link href={`/journal/${article.slug}`}>
                      <h3 className="text-lg font-serif font-bold text-[#E8E2D1] group-hover:text-[#C9A86A] transition-colors leading-snug">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="text-xs sm:text-sm text-[#8E928C] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="px-6 py-4 bg-[#15130A] border-t border-[#444843]/40 flex items-center justify-between text-xs text-[#8E928C]">
                    <span>{article.date}</span>
                    <Link
                      href={`/journal/${article.slug}`}
                      className="text-[#C9A86A] font-bold group-hover:underline flex items-center gap-1"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
