'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { MOCK_ORDERS, COFFEE_PRODUCTS } from '@/lib/mock-data';

export default function CustomerDashboardPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'favorites' | 'profile' | 'contracts'>('orders');
  const [selectedOrderTracking, setSelectedOrderTracking] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-10">
        
        {/* User Profile Header Banner */}
        <div className="bg-[#1E1C11] border border-[#444843] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#2C2A1F] border-2 border-[#C9A86A] flex items-center justify-center text-xl font-bold text-[#C9A86A]">
              DK
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-serif font-bold text-[#E8E2D1]">David Kurniawan</h1>
                <span className="text-[10px] font-mono uppercase bg-[#1D3A25] text-[#9FC69E] px-2 py-0.5 rounded border border-[#9FC69E]/30 font-bold">
                  Certified Roaster
                </span>
              </div>
              <p className="text-xs text-[#8E928C] mt-0.5">
                Head Roaster &bull; Syndicate Specialty Roastery (Jakarta Selatan)
              </p>
              <p className="text-[11px] font-mono text-[#C9A86A] mt-1">
                Client ID: MAF-VIP-9021 &bull; Net-30 Approved
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="px-5 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#E5C281] transition-colors"
            >
              Order New Harvest Lot &rarr;
            </Link>
          </div>
        </div>

        {/* Dashboard Tabs Switcher */}
        <div className="flex items-center gap-3 border-b border-[#444843] pb-2 overflow-x-auto">
          {[
            { id: 'orders', label: 'Orders & Dispatches' },
            { id: 'favorites', label: 'Saved Micro-Lots' },
            { id: 'contracts', label: 'Wholesale Contracts' },
            { id: 'profile', label: 'Roastery Addresses' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2 text-xs md:text-sm font-mono uppercase tracking-wider transition-colors border-b-2 shrink-0 ${
                activeTab === tab.id
                  ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                  : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: ORDERS & SHIPMENTS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-serif font-bold text-[#E8E2D1]">Recent Green Coffee Invoices</h2>
              <span className="text-xs font-mono text-[#8E928C]">Showing 3 recorded dispatches</span>
            </div>

            <div className="space-y-4">
              {MOCK_ORDERS.map((order) => (
                <div
                  key={order.id}
                  className="bg-[#1E1C11] border border-[#444843] rounded-xl p-6 space-y-4 shadow-lg hover:border-[#C9A86A]/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#444843]/50 pb-3 gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#E8E2D1]">{order.id}</span>
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-[#1D3A25] text-[#9FC69E]'
                            : 'bg-[#2C2A1F] text-[#C9A86A]'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <span className="text-xs text-[#8E928C]">{order.date} &bull; Paid via {order.paymentMethod}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base font-bold text-[#C9A86A]">
                        Rp {order.total.toLocaleString('id-ID')}
                      </span>
                      <button
                        onClick={() => setSelectedOrderTracking(order.trackingCode)}
                        className="px-3 py-1 bg-[#2C2A1F] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-mono rounded hover:bg-[#C9A86A] hover:text-[#100E06]"
                      >
                        Track Cargo
                      </button>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2 text-xs">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[#C4C8C1]">
                        <span>{it.quantity} &times; {it.productName} ({it.weight})</span>
                        <span className="font-mono font-bold text-[#E8E2D1]">Rp {it.price.toLocaleString('id-ID')}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#444843]/30 text-[11px] text-[#8E928C]">
                    <span>Tracking: <strong className="font-mono text-[#E8E2D1]">{order.trackingCode}</strong></span>
                    <button className="text-[#C9A86A] hover:underline">
                      Download Official PPN Tax Invoice (PDF)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SAVED LOTS */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#E8E2D1]">Saved Micro-Lots for Cupping</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {COFFEE_PRODUCTS.slice(0, 2).map((p) => (
                <div key={p.id} className="bg-[#1E1C11] border border-[#444843] rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-[#C9A86A]">{p.originGroup}</span>
                    <span className="font-mono font-bold text-[#9FC69E]">{p.cupScore} PTS</span>
                  </div>
                  <h3 className="font-serif font-bold text-[#E8E2D1] text-base">{p.name}</h3>
                  <p className="text-xs text-[#8E928C] line-clamp-2">{p.description}</p>
                  <div className="flex justify-between items-center pt-2 border-t border-[#444843]">
                    <span className="font-mono text-xs text-[#C9A86A]">Rp {p.price.toLocaleString('id-ID')}/kg</span>
                    <Link
                      href={`/shop/${p.slug}`}
                      className="px-3 py-1.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs rounded"
                    >
                      View Lot
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WHOLESALE CONTRACTS */}
        {activeTab === 'contracts' && (
          <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-serif font-bold text-[#E8E2D1]">Active Forward Sourcing Contracts</h2>
            <div className="p-4 bg-[#15130A] border border-[#C9A86A]/40 rounded-lg text-xs space-y-2">
              <div className="flex justify-between">
                <span className="font-bold text-[#E8E2D1]">Harvest Season 2026/2027 Gayo Washed Allocation</span>
                <span className="text-[#9FC69E] font-mono font-bold">STATUS: ACTIVE &bull; LOCKED PRICE</span>
              </div>
              <p className="text-[#8E928C]">
                Committed Volume: 1,200 kg (20 Sacks) &bull; Monthly delivery of 100 kg to Jakarta Roastery &bull; Net-30 Terms.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: ROASTERY PROFILE */}
        {activeTab === 'profile' && (
          <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-6 space-y-4 max-w-2xl text-xs">
            <h2 className="text-xl font-serif font-bold text-[#E8E2D1]">Saved Delivery Address</h2>
            <div className="p-4 bg-[#15130A] border border-[#444843] rounded space-y-1 text-[#C4C8C1]">
              <strong className="text-[#E8E2D1] block text-sm">Syndicate Specialty Roastery</strong>
              <p>Jl. Senopati No. 45, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12190</p>
              <p>Phone: +62 812-3456-7890 &bull; Attn: David Kurniawan</p>
            </div>
          </div>
        )}

        {/* Cargo Tracking Modal */}
        {selectedOrderTracking && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#1E1C11] border-2 border-[#C9A86A] rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
              <div className="flex justify-between items-center border-b border-[#444843] pb-3">
                <h3 className="text-lg font-serif font-bold text-[#E8E2D1]">Cargo Dispatch Telemetry</h3>
                <button
                  onClick={() => setSelectedOrderTracking(null)}
                  className="text-lg text-[#8E928C] hover:text-[#E8E2D1]"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 bg-[#15130A] rounded border border-[#444843]">
                  <span className="text-[#8E928C] block text-[10px]">TRACKING NUMBER</span>
                  <span className="text-[#C9A86A] text-sm font-bold">{selectedOrderTracking}</span>
                </div>

                <div className="space-y-2 border-l-2 border-[#C9A86A] pl-3">
                  <div>
                    <span className="text-[#9FC69E] font-bold block">✓ Delivered to Roastery</span>
                    <span className="text-[10px] text-[#8E928C]">Received by David K. &bull; 14 Aug 2026 14:20</span>
                  </div>
                  <div>
                    <span className="text-[#E8E2D1] font-bold block">Out for Delivery</span>
                    <span className="text-[10px] text-[#8E928C]">Jakarta Distribution Hub &bull; 14 Aug 2026 09:10</span>
                  </div>
                  <div>
                    <span className="text-[#E8E2D1] font-bold block">Dispatched from Syndicate Vault</span>
                    <span className="text-[10px] text-[#8E928C]">Medan Central Logistics &bull; 12 Aug 2026 18:00</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedOrderTracking(null)}
                className="w-full py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase rounded"
              >
                Close Tracking
              </button>
            </div>
          </div>
        )}

      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
