'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SpecimenCard from '@/components/SpecimenCard';
import HumanVerificationCaptcha from '@/components/HumanVerificationCaptcha';
import { COFFEE_PRODUCTS } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { addItem } = useCart();
  const { t, lang } = useLanguage();

  const product = COFFEE_PRODUCTS.find((p) => p.slug === slug);

  const [selectedWeight, setSelectedWeight] = useState<string>('1kg');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'story' | 'reviews'>('specs');
  const [addedToast, setAddedToast] = useState(false);

  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [localReviews, setLocalReviews] = useState<Array<{ id: number; author: string; date: string; rating: number; comment: string }>>([
    {
      id: 1,
      author: 'David K. (Head Roaster, Melbourne)',
      date: '14 Aug 2026',
      rating: 5,
      comment: 'Remarkably clean moisture levels and zero primary defects in the 60kg sack. The mandarin orange acidity shines through beautifully in V60 filter profiles.',
    },
    {
      id: 2,
      author: 'Arya Wicaksana (Surabaya Roastery)',
      date: '02 Aug 2026',
      rating: 5,
      comment: 'Bean density is exceptional. Excellent heat transfer response on our Giesen W15A. Will be booking a multi-sack allocation for the rest of the year.',
    },
  ]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8 text-center">
          <div className="space-y-4">
            <h1 className="text-3xl font-serif font-black text-[#C9A86A]">
              {lang === 'id' ? 'Biji Kopi Tidak Ditemukan' : 'Specimen Not Found'}
            </h1>
            <p className="text-sm text-[#8E928C]">
              {lang === 'id'
                ? 'Lot kopi yang diminta tidak ditemukan di vault atau tautan salah.'
                : 'The requested coffee lot is no longer in the syndicate vault or the URL is invalid.'}
            </p>
            <Link href="/shop" className="inline-block px-6 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs rounded">
              {t('cart_continue_shopping')}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const weightOptions = [
    { label: '250g Sample', value: '250g', multiplier: 0.32 },
    { label: '500g Pouch', value: '500g', multiplier: 0.58 },
    { label: '1kg Standard', value: '1kg', multiplier: 1.0 },
    { label: '5kg Bulk Pack', value: '5kg', multiplier: 4.75 },
    { label: '60kg Jute Sack', value: '60kg Sack', multiplier: 54.0 },
  ];

  const currentMultiplier = weightOptions.find((w) => w.value === selectedWeight)?.multiplier || 1.0;
  const unitPrice = Math.round(product.price * currentMultiplier);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addItem(product, selectedWeight, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const relatedProducts = COFFEE_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.originGroup === product.originGroup || p.process === product.process)
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#8E928C] mb-8">
          <Link href="/" className="hover:text-[#E8E2D1]">{lang === 'id' ? 'Beranda' : 'Home'}</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#E8E2D1]">{t('nav_shop')}</Link>
          <span>/</span>
          <Link href={`/shop?origin=${product.originGroup.toLowerCase().replace(' ', '-')}`} className="hover:text-[#E8E2D1]">
            {product.originGroup}
          </Link>
          <span>/</span>
          <span className="text-[#C9A86A] truncate max-w-xs">{product.name}</span>
        </nav>

        {/* ========================================= */}
        {/* TOP PRODUCT SECTION: GALLERY & PURCHASE */}
        {/* ========================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#444843]/60">
          
          {/* Visual Showcase (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative bg-[#1E1C11] border-2 border-[#C9A86A]/60 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[420px] shadow-2xl overflow-hidden">
              {/* Decorative Corner Ornaments */}
              <div className="absolute top-3 left-3 text-[10px] font-mono text-[#8E928C]">
                VAULT ID: {product.id.toUpperCase()}
              </div>
              <div className="absolute top-3 right-3 text-[10px] font-mono text-[#9FC69E] bg-[#1D3A25] px-2 py-0.5 rounded">
                {product.stockStatus}
              </div>

              {/* Large Jute Mockup Container */}
              <div className="w-48 h-64 bg-[#2C2A1F] border-2 border-[#C9A86A] rounded-lg shadow-2xl flex flex-col items-center justify-between p-4 relative overflow-hidden my-4">
                <div className="w-full border-t border-dashed border-[#C9A86A]/80" />
                
                <div className="text-center my-auto space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-[#8E928C] block uppercase">
                    HARVEST {product.harvestDate}
                  </span>
                  <span className="text-base font-serif font-black text-[#E8E2D1] tracking-wider block">
                    {product.name}
                  </span>
                  <span className="text-xs font-mono text-[#C9A86A] block">
                    {product.altitude}
                  </span>
                  <span className="text-[10px] text-[#BFC9BE] bg-[#15130A] px-2 py-0.5 rounded inline-block font-mono mt-2">
                    {product.process.toUpperCase()} PROCESS
                  </span>
                </div>

                <div className="w-full text-center border-t border-[#444843] pt-1">
                  <span className="text-[9px] font-mono text-[#8E928C]">
                    SCREEN {product.screenSize} &bull; {product.moisture} H2O
                  </span>
                </div>
              </div>

              {/* Cup Score Seal */}
              <div className="absolute bottom-4 right-4 bg-[#15130A] border border-[#C9A86A] px-3 py-1.5 rounded-lg shadow-xl text-center">
                <span className="text-[9px] font-mono text-[#8E928C] block uppercase">{t('product_cup_score')}</span>
                <span className="text-lg font-mono font-black text-[#C9A86A]">{product.cupScore}</span>
              </div>
            </div>

            {/* Micro-guarantee Badges */}
            <div className="grid grid-cols-3 gap-2 text-center text-[11px] text-[#8E928C]">
              <div className="bg-[#1E1C11] border border-[#444843] p-2 rounded">
                <span className="text-[#C9A86A] block font-bold">100% Arabica</span>
                <span>Single Farm</span>
              </div>
              <div className="bg-[#1E1C11] border border-[#444843] p-2 rounded">
                <span className="text-[#C9A86A] block font-bold">GrainPro</span>
                <span>Hermetic Sealed</span>
              </div>
              <div className="bg-[#1E1C11] border border-[#444843] p-2 rounded">
                <span className="text-[#C9A86A] block font-bold">Direct Trade</span>
                <span>Co-op Premium</span>
              </div>
            </div>
          </div>

          {/* Purchasing & Configuration (Right 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono tracking-widest text-[#C9A86A] font-bold uppercase px-2.5 py-0.5 bg-[#2C2A1F] border border-[#C9A86A]/30 rounded">
                  {product.originGroup}
                </span>
                <span className="text-xs font-mono text-[#8E928C]">
                  {product.region}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif font-black text-[#E8E2D1] leading-tight">
                {product.name}
              </h1>
              
              <p className="text-sm text-[#C4C8C1] mt-2 italic">
                &ldquo;{product.tagline}&rdquo;
              </p>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex text-[#C9A86A] text-sm">
                  {'★'.repeat(5)}
                </div>
                <span className="text-xs font-mono font-bold text-[#E8E2D1]">
                  {product.rating} / 5.0
                </span>
                <span className="text-xs text-[#8E928C]">
                  ({product.reviewCount} {lang === 'id' ? 'ulasan cupping terverifikasi' : 'verified roaster cuppings'})
                </span>
              </div>
            </div>

            {/* Price Display */}
            <div className="p-4 bg-[#1E1C11] border border-[#444843] rounded-xl flex items-baseline justify-between">
              <div>
                <span className="text-xs text-[#8E928C] block">
                  {lang === 'id' ? `Harga untuk kemasan ${selectedWeight}` : `Price for ${selectedWeight}`}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-mono font-black text-[#C9A86A]">
                    Rp {unitPrice.toLocaleString('id-ID')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#8E928C] line-through font-mono">
                      Rp {Math.round(product.originalPrice * currentMultiplier).toLocaleString('id-ID')}
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono text-[#9FC69E] block">
                  {product.stock} kg {lang === 'id' ? 'stok tersedia' : 'in roastery stock'}
                </span>
                <span className="text-[10px] text-[#8E928C]">
                  {lang === 'id' ? 'Dikirim dalam 24 jam dari gudang' : 'Ships within 24h from roastery'}
                </span>
              </div>
            </div>

            {/* Tasting Notes Pills */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#C9A86A] uppercase block">
                {t('product_tasting_notes')}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="text-xs px-3 py-1 bg-[#2C2A1F] text-[#E8E2D1] border border-[#C9A86A]/40 rounded-full font-serif"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Weight / Packaging Sizing Selector */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-[#C9A86A] uppercase block">
                {t('product_select_packaging')}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {weightOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedWeight(opt.value)}
                    className={`p-2.5 text-left rounded border transition-all ${
                      selectedWeight === opt.value
                        ? 'bg-[#2C2A1F] border-[#C9A86A] text-[#C9A86A] shadow-md font-bold'
                        : 'bg-[#15130A] border-[#444843] text-[#C4C8C1] hover:border-[#8E928C]'
                    }`}
                  >
                    <span className="text-xs font-mono block">{opt.label}</span>
                    <span className="text-[11px] text-[#8E928C] font-mono">
                      Rp {Math.round(product.price * opt.multiplier).toLocaleString('id-ID')}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Stepper & Add to Cart */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4">
                {/* Stepper */}
                <div className="flex items-center border border-[#444843] rounded bg-[#1E1C11] h-12">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 text-sm text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] h-full transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-mono font-bold text-[#E8E2D1]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 text-sm text-[#8E928C] hover:text-[#E8E2D1] hover:bg-[#2C2A1F] h-full transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-[#C9A86A] text-[#100E06] font-bold text-sm uppercase tracking-widest rounded hover:bg-[#E5C281] transition-all shadow-lg hover:shadow-[#C9A86A]/20 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span>{t('product_add_to_cart')} &bull; Rp {totalPrice.toLocaleString('id-ID')}</span>
                </button>
              </div>

              {addedToast && (
                <div className="p-2 bg-[#1D3A25] border border-[#9FC69E] text-[#9FC69E] text-xs rounded text-center font-mono animate-fade-in">
                  &#10003; {quantity} &times; {product.name} ({selectedWeight}) {t('product_added_toast')}
                </div>
              )}

              {/* B2B Wholesale Sample Link */}
              <div className="text-center pt-2">
                <Link
                  href={`/wholesale?bean=${encodeURIComponent(product.name)}`}
                  className="text-xs font-mono text-[#8E928C] hover:text-[#C9A86A] underline"
                >
                  {lang === 'id' 
                    ? 'Butuh lot karung komersial atau kontrak suplai roastery? Ajukan Penawaran B2B →'
                    : 'Need commercial container lots or custom roaster contract? Submit B2B Inquiry →'}
                </Link>
              </div>
            </div>

          </div>

        </div>

        {/* ========================================= */}
        {/* LOWER SECTION: TABS & DATA SHEET */}
        {/* ========================================= */}
        <div className="py-12 space-y-8">
          {/* Tabs Switcher */}
          <div className="flex items-center gap-4 border-b border-[#444843] pb-2 flex-wrap">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-2 text-sm font-mono uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'specs'
                  ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                  : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
              }`}
            >
              {lang === 'id' ? 'Spesifikasi & Ketertelusuran' : 'Technical Specifications & Traceability'}
            </button>
            <button
              onClick={() => setActiveTab('story')}
              className={`pb-2 text-sm font-mono uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'story'
                  ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                  : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
              }`}
            >
              {lang === 'id' ? 'Kisah Kebun & Terroir' : 'Estate Story & Terroir'}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 text-sm font-mono uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'reviews'
                  ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                  : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
              }`}
            >
              {lang === 'id' ? `Ulasan Cupping (${product.reviewCount})` : `Roaster Cupping Reviews (${product.reviewCount})`}
            </button>
          </div>

          {/* Tab 1: Technical Specs Data Sheet */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Specs Table (Left 7 Cols) */}
              <div className="lg:col-span-7 bg-[#1E1C11] border border-[#444843] rounded-xl overflow-hidden shadow-xl">
                <div className="p-4 bg-[#222015] border-b border-[#444843] font-mono text-xs text-[#C9A86A] uppercase font-bold tracking-wider">
                  {lang === 'id' ? 'Lembar Data Teknis Biji Kopi SCA' : 'SCA Lot Green Coffee Data Sheet'}
                </div>
                <div className="divide-y divide-[#444843]/40 text-xs">
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{lang === 'id' ? 'Asal & Teritori' : 'Origin & Territory'}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.region}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{lang === 'id' ? 'Perkebunan / Micro-Mill' : 'Estate / Micro-Mill'}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.farm}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{lang === 'id' ? 'Petani / Koperasi' : 'Producer / Cooperative'}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.producer}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_altitude')}</span>
                    <span className="font-mono font-bold text-[#C9A86A]">{product.altitude}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_variety')}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.variety}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_process')}</span>
                    <span className="font-mono font-bold text-[#9FC69E]">{product.process}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">Grade SCA</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.grade}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_moisture')}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.moisture}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_density')}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.density}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_screen_size')}</span>
                    <span className="font-mono font-bold text-[#E8E2D1]">{product.screenSize}</span>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-[#8E928C]">{t('product_harvest_window')}</span>
                    <span className="font-mono font-bold text-[#C9A86A]">{product.harvestDate}</span>
                  </div>
                </div>
              </div>

              {/* Sensory Radar / Bars (Right 5 Cols) */}
              <div className="lg:col-span-5 bg-[#1E1C11] border border-[#444843] rounded-xl p-6 space-y-5">
                <h4 className="text-sm font-serif font-bold text-[#E8E2D1] uppercase tracking-wider border-b border-[#444843] pb-3">
                  {lang === 'id' ? 'Atribut Sensorik (Skala SCA 1-10)' : 'Sensory Attributes (SCA Scale 1-10)'}
                </h4>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#8E928C]">Acidity (Keasaman Buah)</span>
                      <span className="font-mono text-[#C9A86A]">{product.flavorProfile.acidity}/10</span>
                    </div>
                    <div className="w-full bg-[#15130A] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#C9A86A] h-full" style={{ width: `${product.flavorProfile.acidity * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#8E928C]">Body & Mouthfeel</span>
                      <span className="font-mono text-[#C9A86A]">{product.flavorProfile.body}/10</span>
                    </div>
                    <div className="w-full bg-[#15130A] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#C9A86A] h-full" style={{ width: `${product.flavorProfile.body * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#8E928C]">Sweetness (Kemanisan Alami)</span>
                      <span className="font-mono text-[#C9A86A]">{product.flavorProfile.sweetness}/10</span>
                    </div>
                    <div className="w-full bg-[#15130A] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#C9A86A] h-full" style={{ width: `${product.flavorProfile.sweetness * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#8E928C]">Aroma & Fragrance</span>
                      <span className="font-mono text-[#C9A86A]">{product.flavorProfile.aroma}/10</span>
                    </div>
                    <div className="w-full bg-[#15130A] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#C9A86A] h-full" style={{ width: `${product.flavorProfile.aroma * 10}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#8E928C]">Clean Aftertaste</span>
                      <span className="font-mono text-[#C9A86A]">{product.flavorProfile.aftertaste}/10</span>
                    </div>
                    <div className="w-full bg-[#15130A] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#C9A86A] h-full" style={{ width: `${product.flavorProfile.aftertaste * 10}%` }} />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-[#15130A] rounded border border-[#444843] text-xs text-[#8E928C] leading-relaxed">
                  <strong className="text-[#E8E2D1] block mb-1">
                    {lang === 'id' ? 'Rekomendasi Profil Sangrai:' : 'Roasting Recommendation:'}
                  </strong>
                  {lang === 'id'
                    ? 'Sangat ideal untuk profil light-to-medium guna menonjolkan ester buah aromatik, atau fase Maillard diperpanjang untuk racikan espresso berimbang.'
                    : 'Best suited for light-to-medium development to highlight the delicate fruit esters, or stretched Maillard phase for balanced espresso applications.'}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Story & Terroir */}
          {activeTab === 'story' && (
            <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-8 space-y-4 max-w-4xl leading-relaxed text-sm text-[#C4C8C1]">
              <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">
                {lang === 'id' ? `Warisan Terroir: ${product.region}` : `Origin Heritage: ${product.region}`}
              </h3>
              <p>{product.description}</p>
              <p>
                {lang === 'id'
                  ? 'Ditanam di atas tanah vulkanik kaya hara tanpa pestisida kimia sintetis. Iklim mikro dataran tinggi ditandai dengan kabut pagi yang pekat dan sinar matahari tropis berintensitas tinggi, menghasilkan fluktuasi suhu diurnal yang memperkaya kandungan gula alami pada ceri kopi.'
                  : 'Grown on mineral-rich volcanic soil without harmful pesticides. The microclimate features dense morning mountain mists followed by intense tropical sunshine, creating optimal diurnal temperature fluctuations that slowly mature the coffee cherry pulp.'}
              </p>
            </div>
          )}

          {/* Tab 3: Customer Reviews */}
          {activeTab === 'reviews' && (
            <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-8 space-y-6 max-w-4xl">
              <div className="flex items-center justify-between border-b border-[#444843] pb-4">
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">
                    {lang === 'id' ? 'Ulasan Roaster Terverifikasi' : 'Verified Roaster Feedback'}
                  </h3>
                  <p className="text-xs text-[#8E928C]">
                    {lang === 'id' ? `Rata-rata 5.0/5 dari ${localReviews.length} pembeli terverifikasi` : `Average rating 5.0/5 from ${localReviews.length} certified buyers`}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowReviewModal(true);
                    setReviewSubmitted(false);
                    setReviewError('');
                    setIsCaptchaVerified(false);
                  }}
                  className="px-4 py-2 bg-[#2C2A1F] text-[#C9A86A] border border-[#C9A86A]/40 rounded text-xs font-bold hover:bg-[#C9A86A] hover:text-[#100E06] transition-colors"
                >
                  {lang === 'id' ? '+ Tulis Ulasan Cupping' : '+ Write a Cupping Note'}
                </button>
              </div>

              <div className="space-y-4 divide-y divide-[#444843]/40">
                {localReviews.map((rev) => (
                  <div key={rev.id} className="pt-3 first:pt-0 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#E8E2D1] flex items-center gap-1.5">
                        <span>{rev.author}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#9FC69E]/10 border border-[#9FC69E]/30 text-[#9FC69E] rounded">
                          ✓ Verified
                        </span>
                      </span>
                      <span className="text-[#8E928C] font-mono">{rev.date}</span>
                    </div>
                    <div className="flex text-[#C9A86A] text-xs">
                      {'★'.repeat(rev.rating)}
                    </div>
                    <p className="text-xs text-[#C4C8C1]">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal for Submitting Cupping Note */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#1E1C11] border border-[#C9A86A]/40 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
              <button
                onClick={() => setShowReviewModal(false)}
                className="absolute right-4 top-4 text-[#8E928C] hover:text-[#E8E2D1] text-lg font-mono"
              >
                ✕
              </button>

              <div className="border-b border-[#444843] pb-3">
                <span className="text-xs font-mono uppercase text-[#C9A86A] tracking-wider">
                  Syndicate Sensory Panel
                </span>
                <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">
                  {lang === 'id' ? 'Kirim Catatan Cupping' : 'Submit Cupping Evaluation'}
                </h3>
              </div>

              {reviewSubmitted ? (
                <div className="p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-green-950/60 border border-green-500/40 text-green-400 flex items-center justify-center text-2xl mx-auto">
                    ✓
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#E8E2D1]">
                    {lang === 'id' ? 'Ulasan Berhasil Diverifikasi & Ditambahkan' : 'Review Verified & Published'}
                  </h4>
                  <p className="text-xs text-[#8E928C]">
                    {lang === 'id'
                      ? 'Terima kasih atas kontribusi kurasi sensorik Anda pada spesimen ini.'
                      : 'Thank you for your sensory evaluation contribution.'}
                  </p>
                  <button
                    onClick={() => setShowReviewModal(false)}
                    className="px-6 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase rounded"
                  >
                    OK
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!isCaptchaVerified) {
                      setReviewError('Please verify human clearance (CAPTCHA) to post your review.');
                      return;
                    }
                    if (!reviewAuthor.trim() || !reviewComment.trim()) {
                      setReviewError('Please complete all required fields.');
                      return;
                    }
                    setLocalReviews([
                      {
                        id: Date.now(),
                        author: reviewAuthor.trim(),
                        date: 'Just now',
                        rating: reviewRating,
                        comment: reviewComment.trim(),
                      },
                      ...localReviews,
                    ]);
                    setReviewSubmitted(true);
                  }}
                  className="space-y-4 text-xs"
                >
                  {reviewError && (
                    <div className="p-2.5 bg-red-950/40 border border-red-500/40 text-red-300 rounded flex items-center gap-2">
                      <span>⚠️</span>
                      <span>{reviewError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block uppercase tracking-wider text-[#C9A86A] font-semibold mb-1">
                      Roaster / Evaluator Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="e.g. Hendra Pratama (Q-Grader, Bandung)"
                      className="w-full px-3 py-2.5 bg-[#15130A] border border-[#444843] rounded-lg text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-[#C9A86A] font-semibold mb-1">
                      SCA Quality Rating
                    </label>
                    <div className="flex gap-2">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className={`px-3 py-1.5 rounded font-mono text-xs border ${
                            reviewRating === star
                              ? 'bg-[#C9A86A] text-[#100E06] border-[#C9A86A] font-bold'
                              : 'bg-[#15130A] text-[#8E928C] border-[#444843] hover:border-[#C9A86A]'
                          }`}
                        >
                          {'★'.repeat(star)} ({star} / 5)
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-[#C9A86A] font-semibold mb-1">
                      Cupping Notes & Roast Profile Findings *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share your cup profile, acidity remarks, sweetness, and RoR notes..."
                      className="w-full px-3 py-2.5 bg-[#15130A] border border-[#444843] rounded-lg text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Human Verification CAPTCHA */}
                  <HumanVerificationCaptcha
                    onVerify={(valid) => {
                      setIsCaptchaVerified(valid);
                      if (valid) setReviewError('');
                    }}
                    label="Anti-Spam Human Verification"
                  />

                  <div className="flex justify-end gap-2 pt-2 border-t border-[#444843]">
                    <button
                      type="button"
                      onClick={() => setShowReviewModal(false)}
                      className="px-4 py-2.5 bg-[#15130A] border border-[#444843] text-[#8E928C] hover:text-[#E8E2D1] rounded font-bold uppercase"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!isCaptchaVerified}
                      className={`px-6 py-2.5 font-bold uppercase rounded transition-all ${
                        isCaptchaVerified
                          ? 'bg-[#C9A86A] text-[#100E06] hover:bg-[#E5C281] cursor-pointer'
                          : 'bg-[#2C2A1F] text-[#E8E2D1]/40 border border-[#444843] cursor-not-allowed'
                      }`}
                    >
                      Publish Cupping Note →
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ========================================= */}
        {/* RELATED SPECIMENS CAROUSEL */}
        {/* ========================================= */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t border-[#444843]/60 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  {lang === 'id' ? 'Rekomendasi Kurator' : 'Recommended Pairings'}
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#E8E2D1] mt-0.5">
                  {t('product_related_lots')}
                </h3>
              </div>
              <Link href="/shop" className="text-xs font-mono text-[#C9A86A] hover:underline">
                {t('featured_view_all')} &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <SpecimenCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
