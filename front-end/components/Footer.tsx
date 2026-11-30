'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';

export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please provide a valid roastery or business email address.');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="bg-[#100E06] border-t border-[#444843] text-[#C4C8C1] pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#444843]/50">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#C9A86A] bg-[#1E1C11] shrink-0">
                <Image
                  src="/logo.png"
                  alt="Mafioso Kopi Emblem"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-2xl font-serif font-black tracking-widest text-[#E8E2D1] uppercase block leading-none">
                  MAFIOSO KOPI
                </span>
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#C9A86A] block mt-1 uppercase">
                  INDONESIAN COFFEE SYNDICATE
                </span>
              </div>
            </div>

            <p className="text-sm text-[#8E928C] leading-relaxed max-w-sm">
              {t('footer_tagline')}
            </p>

            <div className="flex items-center gap-4 text-xs font-mono text-[#C9A86A]">
              <span>{t('footer_hubs')}</span>
            </div>

            <div className="pt-2 flex items-center gap-3 text-[#8E928C]">
              {['Instagram', 'LinkedIn', 'WhatsApp', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href={`#${social.toLowerCase()}`}
                  className="px-3 py-1 bg-[#1E1C11] border border-[#444843] rounded text-xs hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Shop & Catalog */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
              {t('footer_quick_links')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="hover:text-[#E8E2D1] transition-colors">All Green Beans</Link></li>
              <li><Link href="/shop?origin=sumatra" className="hover:text-[#E8E2D1] transition-colors">Sumatra Highlands</Link></li>
              <li><Link href="/shop?origin=west-java" className="hover:text-[#E8E2D1] transition-colors">West Java Preanger</Link></li>
              <li><Link href="/shop?origin=east-java" className="hover:text-[#E8E2D1] transition-colors">East Java Ijen</Link></li>
              <li><Link href="/shop?origin=bali" className="hover:text-[#E8E2D1] transition-colors">Bali Kintamani</Link></li>
              <li><Link href="/shop?origin=other-origins" className="hover:text-[#E8E2D1] transition-colors">Toraja & Papua Lots</Link></li>
              <li><Link href="/menu" className="hover:text-[#E8E2D1] transition-colors">{t('nav_menu')}</Link></li>
            </ul>
          </div>

          {/* Col 3: B2B & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
              {t('footer_b2b')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/wholesale" className="hover:text-[#E8E2D1] transition-colors">Wholesale Program</Link></li>
              <li><Link href="/wholesale#sample" className="hover:text-[#E8E2D1] transition-colors">Request Bean Samples</Link></li>
              <li><Link href="/wholesale#contract" className="hover:text-[#E8E2D1] transition-colors">Annual Supply Contracts</Link></li>
              <li><Link href="/origins" className="hover:text-[#E8E2D1] transition-colors">Traceability Maps</Link></li>
              <li><Link href="/customer/dashboard" className="hover:text-[#E8E2D1] transition-colors">Client Portal</Link></li>
              <li><Link href="/admin/dashboard" className="hover:text-[#E8E2D1] transition-colors">Staff ERP Login</Link></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
              {t('footer_newsletter_title')}
            </h4>
            <p className="text-xs text-[#8E928C] leading-relaxed">
              {t('footer_newsletter_desc')}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus('idle');
                }}
                placeholder={t('footer_newsletter_placeholder')}
                className="w-full bg-[#1E1C11] border border-[#444843] rounded px-3 py-2 text-xs text-[#E8E2D1] placeholder-[#8E928C] focus:border-[#C9A86A] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-2 bg-[#C9A86A] text-[#100E06] text-xs font-bold uppercase tracking-wider rounded hover:bg-[#E5C281] transition-colors"
              >
                {t('footer_newsletter_btn')}
              </button>
            </form>

            {status === 'success' && (
              <p className="text-xs text-[#9FC69E] bg-[#1D3A25] p-2 rounded flex items-center gap-1.5">
                <span>&#10003;</span> Subscribed to Syndicate Log.
              </p>
            )}

            {status === 'error' && (
              <p className="text-xs text-[#FFB4AB] bg-[#93000A]/40 p-2 rounded">
                {errorMessage}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E928C]">
          <p>&copy; 2026 Mafioso Kopi Syndicate. {t('footer_rights')}</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-[#E8E2D1] transition-colors">{t('nav_about')}</Link>
            <Link href="/journal" className="hover:text-[#E8E2D1] transition-colors">{t('nav_journal')}</Link>
            <Link href="/contact" className="hover:text-[#E8E2D1] transition-colors">{t('nav_contact')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
