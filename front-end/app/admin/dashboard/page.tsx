'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { COFFEE_PRODUCTS, CoffeeProduct, MOCK_ORDERS } from '@/lib/mock-data';

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<CoffeeProduct[]>(COFFEE_PRODUCTS);
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'add-lot'>('inventory');
  
  // New Lot Form State
  const [newLot, setNewLot] = useState({
    name: '',
    originGroup: 'Sumatra' as const,
    region: '',
    altitude: '',
    variety: '',
    process: 'Washed' as const,
    cupScore: 86.5,
    price: 150000,
    stock: 500,
    moisture: '11.0%',
    density: '720 g/L',
  });

  const [notification, setNotification] = useState<string>('');

  const handleStockChange = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newStock = Math.max(0, p.stock + delta);
          return {
            ...p,
            stock: newStock,
            stockStatus: newStock === 0 ? 'Out of Stock' : newStock < 50 ? 'Low Stock' : 'In Stock',
          };
        }
        return p;
      })
    );
  };

  const handleAddNewLot = (e: React.FormEvent) => {
    e.preventDefault();
    const created: CoffeeProduct = {
      id: `lot-${Date.now()}`,
      name: newLot.name,
      originGroup: newLot.originGroup,
      region: newLot.region,
      farm: 'Syndicate Experimental Plot',
      producer: 'Cooperative Alliance',
      altitude: newLot.altitude,
      variety: newLot.variety,
      process: newLot.process,
      grade: 'SCA Grade 1 Specialty',
      cupScore: Number(newLot.cupScore),
      tastingNotes: ['Mandarin Orange', 'Caramel', 'Floral Jasmine'],
      flavorProfile: { acidity: 8.5, body: 7.5, sweetness: 9.0, aroma: 8.5, aftertaste: 8.5 },
      moisture: newLot.moisture,
      density: newLot.density,
      screenSize: '16/18',
      harvestDate: 'July 2026',
      price: Number(newLot.price),
      stock: Number(newLot.stock),
      stockStatus: 'In Stock',
      slug: newLot.name.toLowerCase().replace(/\s+/g, '-'),
      image: '/images/beans/sumatra-gayo.jpg',
      description: 'Newly registered experimental lot with verified SCA cupping score.',
      tagline: 'Highland Specialty Green Bean',
      rating: 5.0,
      reviewCount: 1,
      isFeatured: false,
      isBestSeller: false,
    };

    setProducts([created, ...products]);
    setNotification(`Successfully added ${created.name} to Syndicate Vault!`);
    setTimeout(() => setNotification(''), 4000);
    setActiveTab('inventory');
  };

  const totalVaultStockKg = products.reduce((acc, p) => acc + p.stock, 0);

  return (
    <div className="min-h-screen bg-[#15130A] text-[#E8E2D1] flex flex-col font-sans">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-10">
        
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#444843] pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
              Syndicate Operator Console
            </span>
            <h1 className="text-3xl font-serif font-black text-[#E8E2D1] mt-1">
              CENTRAL VAULT & ERP MANAGEMENT
            </h1>
            <p className="text-xs text-[#8E928C]">
              Real-time green bean inventory, moisture calibration, defect audits, and roastery dispatches.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('add-lot')}
              className="px-5 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#E5C281] transition-colors"
            >
              + Register New Harvest Lot
            </button>
          </div>
        </div>

        {notification && (
          <div className="p-3 bg-[#1D3A25] border border-[#9FC69E] text-[#9FC69E] text-xs font-mono rounded text-center">
            {notification}
          </div>
        )}

        {/* Top ERP Metric KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-5 space-y-1">
            <span className="text-[11px] font-mono text-[#8E928C] uppercase">Total Vault Inventory</span>
            <div className="text-2xl font-mono font-black text-[#C9A86A]">
              {totalVaultStockKg.toLocaleString('id-ID')} <span className="text-sm text-[#8E928C]">kg</span>
            </div>
            <span className="text-[10px] text-[#9FC69E]">Across {products.length} registered micro-lots</span>
          </div>

          <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-5 space-y-1">
            <span className="text-[11px] font-mono text-[#8E928C] uppercase">Active Roaster Orders</span>
            <div className="text-2xl font-mono font-black text-[#E8E2D1]">
              18 <span className="text-sm text-[#8E928C]">Dispatches</span>
            </div>
            <span className="text-[10px] text-[#9FC69E]">100% On-Time Carrier Dispatch</span>
          </div>

          <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-5 space-y-1">
            <span className="text-[11px] font-mono text-[#8E928C] uppercase">Average SCA Cup Score</span>
            <div className="text-2xl font-mono font-black text-[#9FC69E]">
              87.2 <span className="text-sm text-[#8E928C]">PTS</span>
            </div>
            <span className="text-[10px] text-[#8E928C]">Specialty Grade 1 Certified</span>
          </div>

          <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-5 space-y-1">
            <span className="text-[11px] font-mono text-[#8E928C] uppercase">Monthly B2B Settle</span>
            <div className="text-2xl font-mono font-black text-[#C9A86A]">
              Rp 482.5M
            </div>
            <span className="text-[10px] text-[#9FC69E]">+24% vs Last Harvest Cycle</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-4 border-b border-[#444843] pb-2">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`pb-2 text-xs md:text-sm font-mono uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'inventory'
                ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
            }`}
          >
            Vault Master Inventory ({products.length} Lots)
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-2 text-xs md:text-sm font-mono uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'orders'
                ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
            }`}
          >
            Roastery Orders & Deliveries
          </button>
          <button
            onClick={() => setActiveTab('add-lot')}
            className={`pb-2 text-xs md:text-sm font-mono uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === 'add-lot'
                ? 'text-[#C9A86A] border-[#C9A86A] font-bold'
                : 'text-[#8E928C] border-transparent hover:text-[#E8E2D1]'
            }`}
          >
            + Register Lot
          </button>
        </div>

        {/* TAB 1: MASTER INVENTORY TABLE */}
        {activeTab === 'inventory' && (
          <div className="bg-[#1E1C11] border border-[#444843] rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#444843] font-mono text-[#8E928C] bg-[#15130A]">
                    <th className="py-3.5 px-4">Lot ID & Specimen</th>
                    <th className="py-3.5 px-4">Origin / Region</th>
                    <th className="py-3.5 px-4">Process</th>
                    <th className="py-3.5 px-4 text-center">SCA Score</th>
                    <th className="py-3.5 px-4 text-center">Moisture / Density</th>
                    <th className="py-3.5 px-4 text-right">Price / kg</th>
                    <th className="py-3.5 px-4 text-center">Stock (kg)</th>
                    <th className="py-3.5 px-4 text-center">Quick Stock Adjust</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#444843]/40 font-mono">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#2C2A1F]/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <Link href={`/shop/${p.slug}`} className="font-serif font-bold text-[#E8E2D1] hover:text-[#C9A86A] text-sm block">
                          {p.name}
                        </Link>
                        <span className="text-[10px] text-[#8E928C]">{p.id.toUpperCase()}</span>
                      </td>
                      <td className="py-3.5 px-4 text-[#C4C8C1]">
                        {p.originGroup} <span className="text-[#8E928C]">({p.region})</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 bg-[#15130A] border border-[#444843] rounded text-[#9FC69E] text-[10px]">
                          {p.process}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#C9A86A]">
                        {p.cupScore}
                      </td>
                      <td className="py-3.5 px-4 text-center text-[#8E928C]">
                        {p.moisture} &bull; {p.density}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#E8E2D1]">
                        Rp {p.price.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.stock === 0
                            ? 'bg-[#3A1D1D] text-[#FFB4AB]'
                            : p.stock < 50
                            ? 'bg-[#3A2D1D] text-[#C9A86A]'
                            : 'bg-[#1D3A25] text-[#9FC69E]'
                        }`}>
                          {p.stock} kg
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleStockChange(p.id, -60)}
                            title="Deduct 1 Sack (60kg)"
                            className="px-2 py-1 bg-[#15130A] border border-[#444843] hover:border-[#FFB4AB] text-[#FFB4AB] rounded text-[10px]"
                          >
                            -60kg
                          </button>
                          <button
                            onClick={() => handleStockChange(p.id, 60)}
                            title="Add 1 Sack (60kg)"
                            className="px-2 py-1 bg-[#15130A] border border-[#444843] hover:border-[#9FC69E] text-[#9FC69E] rounded text-[10px]"
                          >
                            +60kg
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="bg-[#1E1C11] border border-[#444843] rounded-2xl p-6 space-y-4 shadow-xl">
            <h2 className="text-xl font-serif font-bold text-[#E8E2D1]">Recent Client Freight Invoices</h2>
            <div className="space-y-3 font-mono text-xs">
              {MOCK_ORDERS.map((ord) => (
                <div key={ord.id} className="p-4 bg-[#15130A] border border-[#444843] rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#E8E2D1]">{ord.id}</span>
                    <span className="text-[#8E928C] block">{ord.date} &bull; Paid via {ord.paymentMethod}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#C9A86A] font-bold block">Rp {ord.total.toLocaleString('id-ID')}</span>
                    <span className="text-[#9FC69E] text-[10px]">{ord.status} &bull; {ord.trackingCode}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: REGISTER NEW HARVEST LOT */}
        {activeTab === 'add-lot' && (
          <div className="bg-[#1E1C11] border-2 border-[#C9A86A]/60 rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl space-y-6">
            <div className="border-b border-[#444843] pb-4">
              <h2 className="text-2xl font-serif font-bold text-[#E8E2D1]">Register New Green Coffee Lot</h2>
              <p className="text-xs text-[#8E928C]">Enter the SCA cupping specs and warehouse stock allocations.</p>
            </div>

            <form onSubmit={handleAddNewLot} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Lot Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sumatra Gayo Pantan Musara Anaerobic"
                    value={newLot.name}
                    onChange={(e) => setNewLot({ ...newLot, name: e.target.value })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Origin Group *</label>
                  <select
                    value={newLot.originGroup}
                    onChange={(e) => setNewLot({ ...newLot, originGroup: e.target.value as any })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  >
                    <option value="Sumatra">Sumatra</option>
                    <option value="West Java">West Java</option>
                    <option value="East Java">East Java</option>
                    <option value="Bali">Bali</option>
                    <option value="Other Origins">Other Origins</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Region / Territory *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pegasing, Aceh Tengah"
                    value={newLot.region}
                    onChange={(e) => setNewLot({ ...newLot, region: e.target.value })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Altitude *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 1,550 - 1,700 MASL"
                    value={newLot.altitude}
                    onChange={(e) => setNewLot({ ...newLot, altitude: e.target.value })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Variety *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Typica, Ateng Super"
                    value={newLot.variety}
                    onChange={(e) => setNewLot({ ...newLot, variety: e.target.value })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Process *</label>
                  <select
                    value={newLot.process}
                    onChange={(e) => setNewLot({ ...newLot, process: e.target.value as any })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  >
                    <option value="Washed">Washed</option>
                    <option value="Natural">Natural</option>
                    <option value="Honey">Honey</option>
                    <option value="Anaerobic">Anaerobic</option>
                    <option value="Wet Hulled">Wet Hulled</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">SCA Cup Score (PTS) *</label>
                  <input
                    type="number"
                    step="0.25"
                    min="80"
                    max="100"
                    required
                    value={newLot.cupScore}
                    onChange={(e) => setNewLot({ ...newLot, cupScore: Number(e.target.value) })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Price per Kg (IDR) *</label>
                  <input
                    type="number"
                    step="5000"
                    required
                    value={newLot.price}
                    onChange={(e) => setNewLot({ ...newLot, price: Number(e.target.value) })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Initial Vault Stock (kg) *</label>
                  <input
                    type="number"
                    step="60"
                    required
                    value={newLot.stock}
                    onChange={(e) => setNewLot({ ...newLot, stock: Number(e.target.value) })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[#C9A86A] mb-1 uppercase">Moisture Content *</label>
                  <input
                    type="text"
                    required
                    value={newLot.moisture}
                    onChange={(e) => setNewLot({ ...newLot, moisture: e.target.value })}
                    className="w-full bg-[#15130A] border border-[#444843] rounded px-3 py-2 text-[#E8E2D1] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('inventory')}
                  className="px-5 py-2.5 bg-[#15130A] border border-[#444843] text-[#8E928C] hover:text-[#E8E2D1] font-bold text-xs uppercase rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-2.5 bg-[#C9A86A] text-[#100E06] font-bold text-xs uppercase tracking-wider rounded hover:bg-[#E5C281] transition-colors"
                >
                  Save & Publish Lot to Vault &rarr;
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
