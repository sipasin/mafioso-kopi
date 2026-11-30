'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HumanVerificationCaptcha from '@/components/HumanVerificationCaptcha';
import { useLanguage } from '@/lib/language-context';

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'wholesale',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) {
      setError('Please complete human verification (CAPTCHA) before transmitting.');
      return;
    }
    setError('');

    // Dispatch to backend API
    try {
      await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: `${formData.company ? `[${formData.company}] ` : ''}${formData.inquiryType}`,
          message: formData.message,
        }),
      }).catch(() => null);
    } catch {
      // Fallback grace
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-[#C9A86A]/10 text-[#C9A86A] text-xs font-mono tracking-widest uppercase rounded-full mb-4 border border-[#C9A86A]/30">
            {t('contact_badge')}
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black tracking-tight text-[#E8E2D1] uppercase mb-4">
            {t('contact_title')}
          </h1>
          <p className="text-base text-[#8E928C] leading-relaxed">
            {t('contact_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Headquarters & Direct Channels */}
          <div className="lg:col-span-5 space-y-8 bg-[#1E1C11] border border-[#444843]/60 rounded-2xl p-8 shadow-xl">
            <h2 className="text-xl font-serif font-bold text-[#C9A86A]">
              Central Operations
            </h2>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="font-bold text-[#E8E2D1]">Jakarta Roastery & Cupping Lab</h3>
                  <p className="text-xs text-[#8E928C] mt-1 leading-relaxed">
                    Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12190, Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0">
                  🚢
                </div>
                <div>
                  <h3 className="font-bold text-[#E8E2D1]">Medan Dry Mill & Export Hub</h3>
                  <p className="text-xs text-[#8E928C] mt-1 leading-relaxed">
                    Kawasan Industri Medan (KIM II), Deli Serdang, Sumatera Utara
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0">
                  ✉️
                </div>
                <div>
                  <h3 className="font-bold text-[#E8E2D1]">Encrypted Desk</h3>
                  <p className="text-xs text-[#8E928C] mt-1">
                    wholesale@mafiosokopi.com &bull; trade@syndicateroasters.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#2C2A1F] border border-[#C9A86A]/40 flex items-center justify-center text-[#C9A86A] shrink-0">
                  📱
                </div>
                <div>
                  <h3 className="font-bold text-[#E8E2D1]">WhatsApp VIP Dispatch</h3>
                  <p className="text-xs text-[#C9A86A] font-mono mt-1">
                    +62 812-9876-5432 (24/7 B2B Trade Desk)
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#15130A] border border-[#C9A86A]/20 rounded-xl">
              <span className="text-xs font-mono text-[#C9A86A] block mb-1 font-bold">
                CUPPING VISITS BY APPOINTMENT
              </span>
              <p className="text-xs text-[#8E928C] leading-relaxed">
                Roasteries and Q-Graders are welcome to schedule blind cupping sessions at our Jakarta or Medan labs.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#1E1C11] border border-[#444843]/60 rounded-2xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#C9A86A]/20 text-[#C9A86A] border border-[#C9A86A] rounded-full flex items-center justify-center mx-auto text-2xl">
                  ✓
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#E8E2D1]">
                  Transmission Dispatched
                </h3>
                <p className="text-sm text-[#8E928C] max-w-md mx-auto">
                  Your message has been assigned reference <span className="text-[#C9A86A] font-mono">#MSG-{Math.floor(100000 + Math.random() * 900000)}</span>. Our trade desk officer will follow up within 4 business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-[#C9A86A] hover:bg-[#D8B97B] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                  >
                    Send Another Transmission
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-xl font-serif font-bold text-[#E8E2D1]">
                  Send a Direct Inquiry
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Hendra Wijaya"
                      className="w-full px-4 py-3 bg-[#15130A] border border-[#444843] rounded-xl text-[#E8E2D1] text-sm focus:outline-none focus:border-[#C9A86A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="hendra@roastery.id"
                      className="w-full px-4 py-3 bg-[#15130A] border border-[#444843] rounded-xl text-[#E8E2D1] text-sm focus:outline-none focus:border-[#C9A86A] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold mb-1.5">
                      Company / Roastery
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Syndicate Coffee Lab"
                      className="w-full px-4 py-3 bg-[#15130A] border border-[#444843] rounded-xl text-[#E8E2D1] text-sm focus:outline-none focus:border-[#C9A86A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+62 812-xxxx-xxxx"
                      className="w-full px-4 py-3 bg-[#15130A] border border-[#444843] rounded-xl text-[#E8E2D1] text-sm focus:outline-none focus:border-[#C9A86A] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold mb-1.5">
                    Inquiry Classification
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#15130A] border border-[#444843] rounded-xl text-[#E8E2D1] text-sm focus:outline-none focus:border-[#C9A86A] transition-colors"
                  >
                    <option value="wholesale">Wholesale & Pallet Sacks (60kg+)</option>
                    <option value="samples">Green Bean Sample Box Request</option>
                    <option value="export">FOB / CIF Container Export Contract</option>
                    <option value="private-label">Custom Roasting & Private Label</option>
                    <option value="cupping">Jakarta Cupping Room Booking</option>
                    <option value="general">Other Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C9A86A] font-semibold mb-1.5">
                    Message / Specifications *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specify lot names, volume requirements, target cupping scores, or destination port..."
                    className="w-full px-4 py-3 bg-[#15130A] border border-[#444843] rounded-xl text-[#E8E2D1] text-sm focus:outline-none focus:border-[#C9A86A] transition-colors resize-none"
                  />
                </div>

                {/* Human Verification CAPTCHA */}
                <HumanVerificationCaptcha
                  onVerify={(valid) => {
                    setIsCaptchaVerified(valid);
                    if (valid) setError('');
                  }}
                  label="Bot & Spam Protection"
                />

                {error && (
                  <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-300 text-xs rounded-xl flex items-center gap-2">
                    <span>⚠️</span>
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!isCaptchaVerified}
                  className={`w-full py-4 font-bold text-sm tracking-wider uppercase rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${
                    isCaptchaVerified
                      ? 'bg-[#C9A86A] hover:bg-[#D8B97B] text-[#100E06] hover:shadow-[#C9A86A]/20 cursor-pointer'
                      : 'bg-[#2C2A1F] text-[#E8E2D1]/40 border border-[#444843] cursor-not-allowed'
                  }`}
                >
                  Transmit Inquiry to Trade Desk →
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
