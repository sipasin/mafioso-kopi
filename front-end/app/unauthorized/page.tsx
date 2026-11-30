'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-[#1E1C11] border border-red-500/30 rounded-2xl p-8 text-center shadow-2xl space-y-6">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-red-500/60 shadow-xl mx-auto bg-[#100E06]">
            <Image
              src="/logo.png"
              alt="Mafioso Kopi Logo"
              fill
              sizes="64px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 bg-red-950/50 text-red-300 text-[10px] font-mono tracking-widest uppercase rounded-full border border-red-500/30">
              Access Restricted &bull; 403 Forbidden
            </span>
            <h1 className="text-2xl font-serif font-bold text-[#E8E2D1]">
              Syndicate Security Level Insufficient
            </h1>
            <p className="text-xs text-[#8E928C] leading-relaxed">
              The requested resource requires authorized Admin ERP Syndicate clearance. Your current session does not hold administrative privileges.
            </p>
          </div>

          <div className="pt-4 border-t border-[#444843] flex flex-col gap-2">
            <Link
              href="/login?redirect=/admin/dashboard"
              className="w-full py-3 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#E5C281] transition-colors"
            >
              Sign In as Admin ERP &rarr;
            </Link>
            <Link
              href="/customer/dashboard"
              className="w-full py-3 bg-[#2C2A1F] text-[#C9A86A] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#3D3A2C] transition-colors border border-[#C9A86A]/20"
            >
              Return to Customer Portal
            </Link>
            <Link
              href="/"
              className="text-xs text-[#8E928C] hover:text-[#E8E2D1] pt-2 transition-colors"
            >
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
