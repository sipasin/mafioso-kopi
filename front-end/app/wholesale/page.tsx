'use client';

import React, { useState } from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import HumanVerificationCaptcha from '@/components/HumanVerificationCaptcha';
import { useLanguage } from '@/lib/language-context';

export default function WholesalePage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    roasteryName: '',
    contactName: '',
    email: '',
    phone: '',
    country: 'Indonesia',
    monthlyVolume: '500kg - 1,000kg',
    requestType: 'Sample Kit (5 x 250g)',
    origins: ['Sumatra (Gayo / Mandheling)', 'West Java (Puntang)'],
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCaptchaVerified) {
      setError('Please complete human verification (CAPTCHA) before submitting.');
      return;
    }
    setError('');

    // Transmit to backend
    try {
      await fetch('http://localhost:8000/api/wholesale/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          business_name: formData.roasteryName,
          contact_name: formData.contactName,
          email: formData.email,
          phone: formData.phone,
          city: formData.country,
          monthly_volume: formData.monthlyVolume,
          preferred_origins: formData.origins,
          message: `[${formData.requestType}] ${formData.notes}`,
        }),
      }).catch(() => null);
    } catch {
      // Offline fallback
    }

    setSubmitted(true);
  };

  const toggleOrigin = (origin: string) => {
    setFormData((prev) => {
      const exists = prev.origins.includes(origin);
      if (exists) {
        return { ...prev, origins: prev.origins.filter((o) => o !== origin) };
      } else {
        return { ...prev, origins: [...prev.origins, origin] };
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-16">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
            B2B Commercial Green Coffee Partnerships
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#E8E2D1] tracking-wide">
            {t('wholesale_title')}
          </h1>
          <p className="text-sm sm:text-base text-[#8E928C] leading-relaxed">
            {t('wholesale_subtitle')}
          </p>
        </div>

        {/* Volume Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#1E1C11] border border-[#444843] rounded-2xl p-6 space-y-4 hover:border-[#C9A86A] transition-all">
            <span className="text-xs font-mono text-[#C9A86A] uppercase font-bold">Tier 1 &bull; Micro Roasters</span>
            <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">Spot Sack Orders</h3>
            <p className="text-xs text-[#8E928C] leading-relaxed">
              Order from 1 &times; 60kg GrainPro sack up to 500kg per harvest dispatch. Perfect for boutique specialty roasters and single-origin seasonal rotations.
            </p>
            <div className="pt-2 border-t border-[#444843]/50">
              <span className="text-xs font-mono text-[#9FC69E] block">MOQ: 1 Sack (60kg)</span>
              <span className="text-[11px] text-[#8E928C]">Dispatch within 24–48 hours from vault</span>
            </div>
          </div>

          <div className="bg-[#1E1C11] border-2 border-[#C9A86A]/80 rounded-2xl p-6 space-y-4 shadow-xl relative">
            <div className="absolute top-3 right-3 text-[9px] font-mono uppercase bg-[#C9A86A] text-[#100E06] px-2 py-0.5 rounded font-bold">
              Most Popular
            </div>
            <span className="text-xs font-mono text-[#C9A86A] uppercase font-bold">Tier 2 &bull; Commercial Roasteries</span>
            <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">Pallet & Volume Supply</h3>
            <p className="text-xs text-[#8E928C] leading-relaxed">
              500kg to 3,000kg regular allocations. Includes customized moisture monitoring, fixed seasonal pricing, and palletized direct freight.
            </p>
            <div className="pt-2 border-t border-[#444843]/50">
              <span className="text-xs font-mono text-[#9FC69E] block">Volume Discount: Up to 18%</span>
              <span className="text-[11px] text-[#8E928C]">Scheduled monthly roastery deliveries</span>
            </div>
          </div>

          <div className="bg-[#1E1C11] border border-[#444843] rounded-2xl p-6 space-y-4 hover:border-[#C9A86A] transition-all">
            <span className="text-xs font-mono text-[#C9A86A] uppercase font-bold">Tier 3 &bull; Global Importers</span>
            <h3 className="text-xl font-serif font-bold text-[#E8E2D1]">FCL Container Export</h3>
            <p className="text-xs text-[#8E928C] leading-relaxed">
              Full Container Loads (20ft = 300 sacks / ~18 tonnes). Complete export documentation, ICO Certificate of Origin, and phytosanitary clearance.
            </p>
            <div className="pt-2 border-t border-[#444843]/50">
              <span className="text-xs font-mono text-[#9FC69E] block">FOB Belawan / Tanjung Priok</span>
              <span className="text-[11px] text-[#8E928C]">Full container forward contracting</span>
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* WHOLESALE SAMPLE & CONTRACT INQUIRY FORM */}
        {/* ========================================================= */}
        <section id="sample" className="bg-[#1E1C11] border-2 border-[#C9A86A]/50 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-8">
            
            <div className="text-center space-y-2 border-b border-[#444843] pb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C9A86A] font-bold">
                Direct Communication Channel
              </span>
              <h2 className="text-3xl font-serif font-black text-[#E8E2D1]">
                REQUEST SAMPLE SET OR WHOLESALE QUOTE
              </h2>
              <p className="text-xs text-[#8E928C]">
                Our green coffee trading desk will respond within 4 business hours with detailed cupping notes and FOB/cargo price sheets.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-10 space-y-4 bg-[#15130A] border border-[#9FC69E] rounded-xl p-8">
                <div className="w-16 h-16 rounded-full bg-[#1D3A25] text-[#9FC69E] border border-[#9FC69E] flex items-center justify-center text-2xl mx-auto">
                  ✓
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#E8E2D1]">Inquiry Received by Syndicate Desk</h3>
                <p className="text-xs text-[#C4C8C1] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#E8E2D1]">{formData.contactName}</strong> from <strong className="text-[#E8E2D1]">{formData.roasteryName || 'your roastery'}</strong>. Your request for <strong className="text-[#C9A86A]">{formData.requestType}</strong> has been assigned to our Green Coffee Specialist. We will contact you at <strong className="text-[#E8E2D1]">{formData.email}</strong> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs rounded"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Roastery / Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Roasters"
                      value={formData.roasteryName}
                      onChange={(e) => setFormData({ ...formData, roasteryName: e.target.value })}
                      className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2.5 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Contact Person Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Budi Santoso"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2.5 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Business Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="roaster@apex.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2.5 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+62 812 3456 7890"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2.5 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Estimated Monthly Volume</label>
                    <select
                      value={formData.monthlyVolume}
                      onChange={(e) => setFormData({ ...formData, monthlyVolume: e.target.value })}
                      className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2.5 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                    >
                      <option>Under 100kg (Micro Batches)</option>
                      <option>100kg - 500kg (Boutique Roastery)</option>
                      <option>500kg - 1,000kg (Commercial)</option>
                      <option>1,000kg - 5,000kg (Multi-Branch)</option>
                      <option>5,000kg+ (Industrial & Importers)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Inquiry Type</label>
                    <select
                      value={formData.requestType}
                      onChange={(e) => setFormData({ ...formData, requestType: e.target.value })}
                      className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2.5 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                    >
                      <option>Sample Kit (5 x 250g Green Beans)</option>
                      <option>Spot Lot Purchase (60kg Sacks)</option>
                      <option>Annual Supply Forward Contract</option>
                      <option>Export Container (FCL 20ft / 40ft)</option>
                      <option>Custom Micro-lot Processing Collaboration</option>
                    </select>
                  </div>
                </div>

                {/* Target Origins Selection */}
                <div className="space-y-2 pt-2 border-t border-[#444843]/50">
                  <label className="block font-mono text-[#C9A86A] uppercase">
                    Select Target Origins of Interest
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {[
                      'Sumatra (Gayo / Mandheling)',
                      'West Java (Puntang)',
                      'East Java (Ijen Plateau)',
                      'Bali (Kintamani)',
                      'Sulawesi (Toraja Sapan)',
                      'Papua (Baliem Wamena)',
                    ].map((origin) => (
                      <label
                        key={origin}
                        className="flex items-center gap-2 p-2 bg-[#15130A] border border-[#444843] rounded cursor-pointer hover:border-[#C9A86A]/50"
                      >
                        <input
                          type="checkbox"
                          checked={formData.origins.includes(origin)}
                          onChange={() => toggleOrigin(origin)}
                          className="accent-[#C9A86A]"
                        />
                        <span className="text-[#C4C8C1]">{origin}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-1">
                  <label className="block font-mono text-[#C9A86A] uppercase">Specific Quality or Processing Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Looking for high acidity anaerobic lots scoring ≥87 SCA for filter roasting..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded p-3 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                {/* Human Verification CAPTCHA */}
                <HumanVerificationCaptcha
                  onVerify={(valid) => {
                    setIsCaptchaVerified(valid);
                    if (valid) setError('');
                  }}
                  label="Commercial Clearance & Anti-Bot Verification"
                />

                {error && (
                  <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-300 text-xs rounded-xl flex items-center gap-2">
                    <span>⚠️</span>
                    <span>{error}</span>
                  </div>
                )}

                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    disabled={!isCaptchaVerified}
                    className={`w-full sm:w-auto px-10 py-4 font-bold text-sm uppercase tracking-widest rounded transition-all shadow-xl font-sans flex items-center justify-center gap-2 mx-auto ${
                      isCaptchaVerified
                        ? 'bg-[#C9A86A] text-[#100E06] hover:bg-[#E5C281] cursor-pointer'
                        : 'bg-[#2C2A1F] text-[#E8E2D1]/40 border border-[#444843] cursor-not-allowed'
                    }`}
                  >
                    SUBMIT WHOLESALE INQUIRY &rarr;
                  </button>
                </div>
              </form>
            )}

          </div>
        </section>

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
