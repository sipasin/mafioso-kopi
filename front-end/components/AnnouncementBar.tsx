'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);
  const { t } = useLanguage();

  if (!isVisible) return null;

  return (
    <aside 
      aria-label="Announcement"
      className="relative z-50 bg-[#C9A86A] text-[#15130A] text-xs font-medium transition-all duration-300 border-b border-[#9A7B3E]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-1.5 flex items-center justify-between gap-4">
        {/* Left / Center: Announcement Message */}
        <div className="flex-1 text-left sm:text-center flex items-center justify-start sm:justify-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="hidden md:inline-block px-1.5 py-0.5 bg-[#15130A] text-[#C9A86A] text-[9px] font-mono uppercase tracking-widest font-bold rounded">
            2026 HARVEST
          </span>
          <span className="text-[11px] sm:text-xs truncate">
            {t('announcement_text')}
          </span>
          <Link
            href="/shop"
            className="underline underline-offset-2 font-bold hover:text-black transition-colors shrink-0 text-[11px] sm:text-xs hidden sm:inline-block"
          >
            {t('announcement_cta')}
          </Link>
        </div>

        {/* Right Controls: Dismiss Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-black/15 rounded text-[#15130A] transition-colors"
            aria-label="Dismiss announcement"
            title="Close"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
