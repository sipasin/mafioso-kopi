'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { JOURNAL_ARTICLES } from '@/lib/mock-data';
import { useLanguage } from '@/lib/language-context';

export default function JournalPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Processing', 'Agronomy', 'Sourcing', 'Roasting & Brewing'];

  const filteredArticles = selectedCategory === 'All'
    ? JOURNAL_ARTICLES
    : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
            {t('journal_badge')}
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#E8E2D1] tracking-wide">
            {t('journal_title')}
          </h1>
          <p className="text-sm sm:text-base text-[#8E928C] leading-relaxed">
            {t('journal_subtitle')}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-colors border ${
                selectedCategory === cat
                  ? 'bg-[#C9A86A] text-[#100E06] border-[#C9A86A] font-bold'
                  : 'bg-[#1E1C11] text-[#8E928C] border-[#444843] hover:text-[#E8E2D1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-[#1E1C11] border border-[#444843] hover:border-[#C9A86A] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-xl"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#8E928C]">
                  <span className="px-2.5 py-0.5 bg-[#2C2A1F] text-[#C9A86A] border border-[#C9A86A]/30 rounded font-mono uppercase font-bold">
                    {article.category}
                  </span>
                  <span>{article.readTime}</span>
                </div>

                <Link href={`/journal/${article.slug}`}>
                  <h3 className="text-xl font-serif font-bold text-[#E8E2D1] group-hover:text-[#C9A86A] transition-colors leading-snug">
                    {article.title}
                  </h3>
                </Link>

                <p className="text-xs sm:text-sm text-[#8E928C] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="px-6 py-4 bg-[#15130A] border-t border-[#444843]/50 flex items-center justify-between text-xs text-[#8E928C]">
                <span>{article.date} &bull; {article.author}</span>
                <Link
                  href={`/journal/${article.slug}`}
                  className="text-[#C9A86A] font-bold group-hover:underline flex items-center gap-1"
                >
                  Read Article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
