'use client';

import React from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { JOURNAL_ARTICLES } from '@/lib/mock-data';
import { useLanguage } from '@/lib/language-context';

export default function JournalArticlePage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { t } = useLanguage();

  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8 text-center">
          <div className="space-y-4">
            <h1 className="text-3xl font-serif font-black text-[#C9A86A]">Article Not Found</h1>
            <p className="text-sm text-[#8E928C]">The requested dispatch could not be retrieved from the syndicate library.</p>
            <Link href="/journal" className="inline-block px-6 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs rounded">
              {t('journal_back_to_list')}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedArticles = JOURNAL_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8E928C]">
          <Link href="/" className="hover:text-[#E8E2D1]">{t('nav_shop')}</Link>
          <span>/</span>
          <Link href="/journal" className="hover:text-[#E8E2D1]">{t('nav_journal')}</Link>
          <span>/</span>
          <span className="text-[#C9A86A] truncate max-w-xs">{article.title}</span>
        </nav>

        {/* Header Header */}
        <header className="space-y-4 border-b border-[#444843] pb-8">
          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 bg-[#2C2A1F] text-[#C9A86A] border border-[#C9A86A]/40 rounded-full font-mono uppercase font-bold">
              {article.category}
            </span>
            <span className="text-[#8E928C]">&bull;</span>
            <span className="text-[#8E928C]">{article.date}</span>
            <span className="text-[#8E928C]">&bull;</span>
            <span className="text-[#8E928C]">{article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#E8E2D1] leading-tight">
            {article.title}
          </h1>

          <p className="text-base text-[#C4C8C1] italic">
            By {article.author}
          </p>
        </header>

        {/* Article Body */}
        <article className="space-y-6 text-sm sm:text-base text-[#C4C8C1] leading-relaxed">
          <p className="text-lg font-serif text-[#E8E2D1] leading-relaxed border-l-2 border-[#C9A86A] pl-4 italic">
            &ldquo;{article.excerpt}&rdquo;
          </p>

          <p>
            Specialty coffee in Indonesia is going through a massive qualitative renaissance. While the country has historically been known for its traditional wet-hulled (Giling Basah) earthy and heavy-bodied profiles, modern processing mills across Gayo, Puntang, and Ijen are setting new global benchmarks for clarity and vibrant fruit sweetness.
          </p>

          <h2 className="text-2xl font-serif font-bold text-[#E8E2D1] pt-4">
            Understanding the Biochemical Transformations
          </h2>

          <p>
            During anaerobic fermentation in sealed barrels, the ambient oxygen level drops below 0.5%, allowing lactic and malic acid-producing bacteria to break down complex fruit sugars without rapid alcoholic over-fermentation. This creates high levels of floral aromatics and refined stone-fruit notes that cup cleanly on the SCA table.
          </p>

          <div className="bg-[#1E1C11] border border-[#C9A86A]/40 rounded-xl p-6 my-6 space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#C9A86A] uppercase tracking-wider">
              Key Roaster Takeaways:
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-[#E8E2D1]">
              <li>Maintain storage moisture between 10.5% – 11.5% with hermetic GrainPro lining.</li>
              <li>Charge temperatures should be calibrated 5°C lower for higher-density anaerobic lots.</li>
              <li>Extend the drying phase gently to prevent tipping or surface scorching of dense green beans.</li>
            </ul>
          </div>

          <p>
            At Mafioso Coffee, we continuously test, document, and share these harvest experiments with our roaster partners globally. We believe that complete transparency in processing science is the key to unlocking the true potential of Indonesian coffee.
          </p>
        </article>

        {/* Author Bio Footer */}
        <div className="bg-[#1E1C11] border border-[#444843] rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#2C2A1F] border border-[#C9A86A] flex items-center justify-center font-bold text-[#C9A86A]">
            MC
          </div>
          <div className="text-xs">
            <h4 className="font-serif font-bold text-[#E8E2D1]">{article.author}</h4>
            <p className="text-[#8E928C]">
              Licensed Q-Arabica Grader and Head of Agronomy at Mafioso Coffee Syndicate. Dedicated to specialty coffee research across Sumatra and Java.
            </p>
          </div>
        </div>

        {/* Related Articles */}
        <div className="pt-8 border-t border-[#444843] space-y-6">
          <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">Read More Dispatches</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                href={`/journal/${rel.slug}`}
                className="bg-[#1E1C11] border border-[#444843] hover:border-[#C9A86A] p-5 rounded-xl block space-y-2 group transition-colors"
              >
                <span className="text-[10px] font-mono text-[#C9A86A] uppercase">{rel.category}</span>
                <h4 className="text-base font-serif font-bold text-[#E8E2D1] group-hover:text-[#C9A86A] transition-colors">
                  {rel.title}
                </h4>
                <p className="text-xs text-[#8E928C] line-clamp-2">{rel.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
