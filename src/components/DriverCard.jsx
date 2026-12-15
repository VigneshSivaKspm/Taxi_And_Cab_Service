import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function DriverCard({ driver, index }) {
  const delay = index * 90;

  return (
    <article
      className="group rounded-[14px] bg-white border border-[#DDE5DF] overflow-hidden shadow-[0_12px_32px_-12px_rgba(20,33,31,0.08)] flex flex-col"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EDF4EF]">
        <img
          src={driver.image}
          alt={driver.alt}
          loading="lazy"
          className="w-full h-full object-cover object-top automotive-image-zoom"
        />
        <span className="absolute bottom-3 left-3 rounded-[6px] bg-[#101917]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#B9C8C0]">
          Illustrative Image
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-flex items-center rounded-[6px] bg-[#FFF3D5] px-2.5 py-1 font-display text-[11.5px] font-bold text-[#14211F]">
            {driver.designation}
          </span>
          <h3 className="mt-3 font-display text-xl font-bold text-[#14211F]">
            {driver.name}
          </h3>
          <p className="mt-1 text-xs text-[#67766E]">
            Fictional demonstration profile
          </p>

          <ul className="mt-4 pt-4 border-t border-[#DDE5DF] space-y-2">
            {driver.focusAreas.map((focus) => (
              <li key={focus} className="flex items-center gap-2 text-sm text-[#52615B]">
                <CheckCircle2 className="w-4 h-4 text-[#326B55] shrink-0" aria-hidden="true" />
                <span>{focus}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
