import React from 'react';
import DynamicIcon from '../components/DynamicIcon';
import { TRUST_INDICATORS } from '../data/brand';

export default function TrustIndicators() {
  return (
    <section
      id="trust-indicators"
      className="bg-[#EDF4EF] border-y border-[#DDE5DF] py-12 sm:py-14"
      aria-label="Illustrative travel demonstration statistics"
    >
      <div className="rovanta-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:divide-x lg:divide-[#DDE5DF]">
          {TRUST_INDICATORS.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex flex-col items-center lg:items-start text-center lg:text-left lg:px-8 first:lg:pl-0 last:lg:pr-0"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-[9px] bg-white border border-[#DDE5DF] text-[#21443A] mb-3">
                <DynamicIcon name={stat.icon} className="w-5 h-5" />
              </div>
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#14211F] tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#52615B]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 pt-5 border-t border-[#DDE5DF] text-center text-xs sm:text-[13px] text-[#67766E]">
          Illustrative business statistics for website demonstration purposes.
        </p>
      </div>
    </section>
  );
}
