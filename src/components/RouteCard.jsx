import React from 'react';
import { ArrowRight, MapPin, ArrowUpRight } from 'lucide-react';

export default function RouteCard({ route, index }) {
  const delay = Math.min(index * 45, 240);

  return (
    <article
      className="group rounded-[14px] bg-white border border-[#DDE5DF] p-5 hover:border-[#21443A]/45 hover:shadow-[0_14px_32px_-12px_rgba(20,33,31,0.12)] transition-all duration-300 flex flex-col justify-between"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="inline-flex items-center rounded-[6px] bg-[#EDF4EF] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#21443A]">
            {route.category}
          </span>
          <MapPin className="w-4 h-4 text-[#FFC247]" aria-hidden="true" />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-display text-lg font-bold text-[#14211F]">
            {route.from}
          </span>
          <ArrowRight className="w-4 h-4 text-[#FFC247] shrink-0" aria-hidden="true" />
          <span className="font-display text-lg font-bold text-[#21443A]">
            {route.to}
          </span>
        </div>

        {/* Minimal route graphic */}
        <div className="mt-4 flex items-center gap-2" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#14211F] shrink-0" />
          <span className="flex-1 route-dash-line" />
          <span className="w-2 h-2 rounded-full bg-[#FFC247] ring-2 ring-[#14211F] shrink-0" />
        </div>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#DDE5DF]/80">
        <a
          href="#contact"
          className="inline-flex items-center justify-between w-full text-[13.5px] font-display font-semibold text-[#14211F] hover:text-[#21443A] transition-colors"
        >
          <span>Enquire About This Route</span>
          <ArrowUpRight
            className="w-4 h-4 text-[#21443A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
