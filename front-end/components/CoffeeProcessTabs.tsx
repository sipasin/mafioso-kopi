'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { COFFEE_PRODUCTS } from '@/lib/mock-data';
import SpecimenCard from './SpecimenCard';

type ProcessType = 'Washed' | 'Natural' | 'Honey' | 'Anaerobic' | 'Wet Hulled';

export default function CoffeeProcessTabs() {
  const [activeProcess, setActiveProcess] = useState<ProcessType>('Washed');

  const processData: Record<
    ProcessType,
    {
      title: string;
      headline: string;
      description: string;
      flavorProfile: string;
      acidity: string;
      body: string;
    }
  > = {
    Washed: {
      title: 'Fully Washed',
      headline: 'Pristine clarity, vibrant citric brightness, and tea-like elegance.',
      description: 'Cherries are mechanically pulped and fermented in clean spring water for 24–36 hours before parchment washing. Highlights terroir nuances, clean fruit acids, and delicate floral notes.',
      flavorProfile: 'Citrus, Jasmine, Green Apple, Caramel, Black Tea',
      acidity: 'High / Bright',
      body: 'Silky & Clean',
    },
    Natural: {
      title: 'Sun-Dried Natural',
      headline: 'Lush whole-cherry drying yielding intense berry sweetness and tropical fruits.',
      description: 'Intact ripe cherries dry slowly on elevated African beds for 21–28 days. The natural sugars inside the pulp infuse directly into the seed, imparting intense berry sweetness and heavy jammy complexity.',
      flavorProfile: 'Strawberry Jam, Dark Chocolate, Dried Fig, Red Grape',
      acidity: 'Medium / Winey',
      body: 'Heavy & Syrupy',
    },
    Honey: {
      title: 'Honey / Miel Process',
      headline: 'Partial mucilage retention delivering luscious sweetness and stonefruit nectar.',
      description: 'Skin is removed while leaving 50%–80% of sticky fruit mucilage intact during drying. Balances the clean acidity of a washed lot with the sweet body of a natural.',
      flavorProfile: 'Tangerine, Wild Blossom Honey, Apricot, Almond Praline',
      acidity: 'Medium-High / Juicy',
      body: 'Velvety & Round',
    },
    Anaerobic: {
      title: 'Anaerobic Fermentation',
      headline: 'Low-oxygen sealed tanks producing winey stonefruit and intoxicating spice.',
      description: 'Cherries or pulped parchment are sealed in stainless steel oxygen-purged tanks under controlled ambient temperatures for 72–120 hours. Yields wild esters and complex layered aromatics.',
      flavorProfile: 'Dark Rum, Black Cherry, Cacao Liquor, Vanilla Pod',
      acidity: 'Complex & Vibrant',
      body: 'Full & Creamy',
    },
    'Wet Hulled': {
      title: 'Giling Basah (Wet Hulled)',
      headline: 'Historic Indonesian method creating legendary earthy spice and dense body.',
      description: 'The iconic heritage method of Sumatra and Sulawesi. Parchment is hulled at 30%–35% moisture before final drying, yielding deep mineral complexity, herbal spices, and dark molasses sweetness.',
      flavorProfile: 'Cedar Wood, Earthy Spice, Pipe Tobacco, Dark Molasses',
      acidity: 'Low & Soft',
      body: 'Massive & Coating',
    },
  };

  const current = processData[activeProcess];

  const matchingProducts = COFFEE_PRODUCTS.filter(
    (p) => p.process === activeProcess
  );

  return (
    <section className="py-20 bg-[#15130A] border-t border-[#444843]/60 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
            Post-Harvest Mastery
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-black text-[#E8E2D1] tracking-wide">
            EXPLORE THE COFFEE PROCESS
          </h2>
          <p className="text-sm md:text-base text-[#8E928C] leading-relaxed">
            How coffee cherry fermentation and drying transform the chemical precursors inside the green bean into unique cupping profiles.
          </p>
        </div>

        {/* Interactive Tabs Header */}
        <div className="flex items-center justify-center gap-2 md:gap-3 flex-wrap mb-10">
          {(Object.keys(processData) as ProcessType[]).map((process) => (
            <button
              key={process}
              onClick={() => setActiveProcess(process)}
              className={`px-4 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-mono tracking-wider transition-all duration-200 border ${
                activeProcess === process
                  ? 'bg-[#C9A86A] text-[#100E06] border-[#C9A86A] font-bold shadow-lg shadow-[#C9A86A]/20 scale-105'
                  : 'bg-[#1E1C11] text-[#C4C8C1] border-[#444843] hover:border-[#C9A86A]/50 hover:text-[#E8E2D1]'
              }`}
            >
              {process}
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-6 md:p-10 mb-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block px-3 py-1 bg-[#2C2A1F] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-mono uppercase rounded">
              {current.title}
            </div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-[#E8E2D1]">
              {current.headline}
            </h3>
            <p className="text-sm text-[#8E928C] leading-relaxed">
              {current.description}
            </p>
            <div className="pt-2">
              <span className="text-xs font-mono text-[#8E928C] block mb-1">SIGNATURE FLAVOR WHEEL NOTES:</span>
              <p className="text-sm font-serif font-semibold text-[#E5C281]">
                {current.flavorProfile}
              </p>
            </div>
          </div>

          <div className="bg-[#15130A] border border-[#444843] rounded-lg p-5 space-y-4">
            <div className="flex justify-between items-center text-xs pb-3 border-b border-[#444843]/50">
              <span className="text-[#8E928C]">Acidity Characteristic:</span>
              <span className="font-mono font-bold text-[#E8E2D1]">{current.acidity}</span>
            </div>
            <div className="flex justify-between items-center text-xs pb-3 border-b border-[#444843]/50">
              <span className="text-[#8E928C]">Mouthfeel & Body:</span>
              <span className="font-mono font-bold text-[#E8E2D1]">{current.body}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#8E928C]">Recommended Use:</span>
              <span className="font-mono font-bold text-[#C9A86A]">Filter & Espresso</span>
            </div>
            <Link
              href={`/shop?process=${activeProcess.toLowerCase().replace(' ', '-')}`}
              className="w-full py-2.5 bg-[#2C2A1F] hover:bg-[#C9A86A] text-[#C9A86A] hover:text-[#100E06] border border-[#C9A86A]/40 font-bold text-xs rounded transition-colors block text-center mt-2"
            >
              Filter All {activeProcess} Beans &rarr;
            </Link>
          </div>
        </div>

        {/* Featured lots under this process */}
        {matchingProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-serif font-bold text-[#E8E2D1]">
                Available {activeProcess} Lots in Stock
              </h4>
              <Link
                href={`/shop?process=${activeProcess.toLowerCase().replace(' ', '-')}`}
                className="text-xs font-mono text-[#C9A86A] hover:underline"
              >
                View all ({matchingProducts.length}) &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {matchingProducts.slice(0, 4).map((product) => (
                <SpecimenCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
