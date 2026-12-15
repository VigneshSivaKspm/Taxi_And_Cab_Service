import React from 'react';
import DynamicIcon from './DynamicIcon';

export default function FeatureItem({ item, index }) {
  const delay = Math.min(index * 50, 250);

  return (
    <div
      className="flex items-start gap-4 rounded-[12px] bg-white border border-[#DDE5DF] p-5 hover:border-[#21443A]/40 transition-colors duration-200"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="w-11 h-11 rounded-[9px] bg-[#EDF4EF] text-[#21443A] flex items-center justify-center shrink-0">
        <DynamicIcon name={item.icon} className="w-5 h-5" />
      </div>
      <div>
        <h3 className="font-display text-[17px] font-bold text-[#14211F]">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[14px] text-[#52615B] leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}
