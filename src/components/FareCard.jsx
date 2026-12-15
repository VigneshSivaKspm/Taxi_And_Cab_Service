import React from 'react';
import { CarFront } from 'lucide-react';

export default function FareCard({ fare }) {
  return (
    <div className="rounded-[12px] bg-white border border-[#DDE5DF] p-5 shadow-[0_8px_24px_-12px_rgba(20,33,31,0.08)]">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#DDE5DF]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[8px] bg-[#EDF4EF] text-[#21443A] flex items-center justify-center shrink-0">
            <CarFront className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display font-bold text-[16px] text-[#14211F]">
              {fare.category}
            </h3>
            <p className="text-xs text-[#67766E]">{fare.note}</p>
          </div>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-3">
        <div className="rounded-[8px] bg-[#FFF3D5]/70 px-3 py-2.5">
          <span className="block text-[11px] font-medium text-[#67766E] uppercase tracking-wider">
            One-Way Example
          </span>
          <span className="font-display text-xl font-extrabold text-[#14211F]">
            {fare.oneWay}
          </span>
        </div>
        <div className="rounded-[8px] bg-[#EDF4EF] px-3 py-2.5">
          <span className="block text-[11px] font-medium text-[#67766E] uppercase tracking-wider">
            Round-Trip Example
          </span>
          <span className="font-display text-xl font-extrabold text-[#21443A]">
            {fare.roundTrip}
          </span>
        </div>
      </div>
    </div>
  );
}
