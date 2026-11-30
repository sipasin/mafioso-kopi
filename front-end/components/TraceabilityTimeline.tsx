'use client';

import React, { useState } from 'react';

export default function TraceabilityTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Highland Terroir',
      subtitle: 'Volcanic Soil & Elevation',
      description: 'Smallholder micro-farms at 1,300 to 2,100 meters above sea level across Sumatra, Java, Bali, and Sulawesi where cool mountain nights concentrate natural fruit sugars.',
      metric: '1,300–2,100 MASL',
    },
    {
      num: '02',
      title: 'Selective Hand-Pick',
      subtitle: '100% Blood-Red Cherries',
      description: 'Only cherries at peak Brix sugar levels (18–24° Brix) are harvested by hand. Underripe and overripe cherries are strictly floated and sorted out at farm gate.',
      metric: '≥ 20° Brix Sugar',
    },
    {
      num: '03',
      title: 'Controlled Ferment',
      subtitle: 'Water, Anaerobic & Natural',
      description: 'Fermentation monitored in clean mountain spring water tanks or anaerobic stainless chambers, followed by sun drying on raised parabolic airflow beds until 11% moisture.',
      metric: '10.5%–11.5% Moisture',
    },
    {
      num: '04',
      title: 'Q-Grader Cupping QC',
      subtitle: 'Triple Picked Grading',
      description: 'Every harvested lot undergoes sensory evaluation by certified Q-Arabica Graders in our sensory laboratory. Only lots scoring ≥ 84 SCA points receive the Syndicate seal.',
      metric: '≥ 85.0 SCA Points',
    },
    {
      num: '05',
      title: 'Hermetic Vault Storage',
      subtitle: 'GrainPro Climate Control',
      description: 'Packed into 5-layer oxygen barrier GrainPro hermetic liners and stored in our humidity-controlled Jakarta/Medan roastery vaults before immediate air or sea freight dispatch.',
      metric: '100% Freshness Guarantee',
    },
  ];

  return (
    <section className="py-20 bg-[#100E06] border-t border-[#444843]/60 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
            The Code of Integrity
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-black text-[#E8E2D1] tracking-wide">
            FROM MOUNTAIN PEAK TO ROASTERY
          </h2>
          <p className="text-sm md:text-base text-[#8E928C] leading-relaxed">
            Every green bean lot is 100% traceable to the cooperative lot, elevation, harvest week, and cupping score.
          </p>
        </div>

        {/* Interactive Steps Bar */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
          {steps.map((step, idx) => (
            <button
              key={step.num}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-lg text-left transition-all duration-200 border ${
                activeStep === idx
                  ? 'bg-[#1E1C11] border-[#C9A86A] shadow-lg shadow-[#C9A86A]/10'
                  : 'bg-[#15130A] border-[#444843] hover:border-[#8E928C]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-mono font-bold ${activeStep === idx ? 'text-[#C9A86A]' : 'text-[#8E928C]'}`}>
                  STEP {step.num}
                </span>
                {activeStep === idx && (
                  <span className="w-2 h-2 rounded-full bg-[#C9A86A] animate-pulse" />
                )}
              </div>
              <h4 className="text-sm font-serif font-bold text-[#E8E2D1] truncate">
                {step.title}
              </h4>
              <p className="text-[11px] text-[#8E928C] mt-0.5 truncate">
                {step.subtitle}
              </p>
            </button>
          ))}
        </div>

        {/* Active Step Showcase */}
        <div className="bg-[#1E1C11] border border-[#444843] rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3">
              <span className="text-2xl md:text-3xl font-mono font-black text-[#C9A86A]">
                {steps[activeStep].num}
              </span>
              <div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#E8E2D1]">
                  {steps[activeStep].title}
                </h3>
                <span className="text-xs font-mono text-[#BFC9BE] uppercase tracking-wider">
                  {steps[activeStep].subtitle}
                </span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#C4C8C1] leading-relaxed max-w-2xl">
              {steps[activeStep].description}
            </p>
          </div>

          <div className="bg-[#15130A] border border-[#C9A86A]/40 rounded-xl p-6 text-center shrink-0 w-full md:w-64 space-y-2">
            <span className="text-xs font-mono text-[#8E928C] block uppercase tracking-widest">
              Standard Benchmark
            </span>
            <span className="text-xl md:text-2xl font-mono font-black text-[#C9A86A] block">
              {steps[activeStep].metric}
            </span>
            <span className="text-[10px] text-[#9FC69E] bg-[#1D3A25] px-2 py-0.5 rounded inline-block">
              SCA Certified Quality
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
