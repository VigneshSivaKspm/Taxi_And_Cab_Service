import React from 'react';
import { Users, Snowflake, Luggage, ArrowRight } from 'lucide-react';

export default function VehicleCard({ vehicle, index }) {
  const isFeatured = vehicle.featured;
  const delay = Math.min(index * 60, 240);

  if (isFeatured) {
    return (
      <article
        className="group rounded-[18px] bg-white border border-[#DDE5DF] overflow-hidden shadow-[0_16px_40px_-14px_rgba(20,33,31,0.1)] hover:border-[#21443A]/50 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
        data-aos="fade-up"
      >
        <div className="lg:col-span-7 relative bg-[#F2F2EE] flex items-center justify-center overflow-hidden min-h-[260px] sm:min-h-[340px]">
          <img
            src={vehicle.image}
            alt={vehicle.alt}
            loading="lazy"
            className="w-full h-full object-cover automotive-image-zoom"
          />
          <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-[7px] bg-[#14211F] text-[#FFC247] px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.1em]">
            Flagship Showroom Category
          </span>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
          <div>
            <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#326B55]">
              {vehicle.category}
            </span>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#14211F]">
              {vehicle.representativeModel}
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4 py-4 border-y border-[#DDE5DF]">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#67766E] font-medium">
                  <Users className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
                  <span>Capacity</span>
                </div>
                <p className="mt-1 font-display text-xl font-bold text-[#14211F]">
                  {vehicle.capacity}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#67766E] font-medium">
                  <Snowflake className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
                  <span>Climate Concept</span>
                </div>
                <p className="mt-1 font-display text-sm font-semibold text-[#14211F]">
                  {vehicle.acConcept}
                </p>
              </div>
              <div className="col-span-2">
                <div className="flex items-center gap-1.5 text-xs text-[#67766E] font-medium">
                  <Luggage className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
                  <span>Luggage Suitability:</span>
                  <span className="text-[#14211F] font-semibold">{vehicle.luggage}</span>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-display font-bold uppercase tracking-[0.12em] text-[#67766E] mb-2.5">
                Ideal Journey Types
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {vehicle.suitableFor.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#52615B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFC247] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[9px] bg-[#FFC247] hover:bg-[#f5b432] text-[#14211F] font-display font-semibold text-sm transition-all duration-200 group/btn"
            >
              <span>Explore This Vehicle</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group flex flex-col justify-between rounded-[14px] bg-white border border-[#DDE5DF] overflow-hidden hover:border-[#21443A]/45 hover:shadow-[0_18px_40px_-14px_rgba(20,33,31,0.13)] transition-all duration-300"
      data-aos="zoom-in"
      data-aos-delay={delay}
    >
      <div>
        <div className="relative aspect-[16/10] bg-[#F2F2EE] overflow-hidden border-b border-[#DDE5DF]">
          <img
            src={vehicle.image}
            alt={vehicle.alt}
            loading="lazy"
            className="w-full h-full object-cover automotive-image-zoom"
          />
          <span className="absolute top-3 left-3 rounded-[6px] bg-white/95 backdrop-blur-sm border border-[#DDE5DF] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#21443A]">
            {vehicle.category}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-[19px] font-bold text-[#14211F]">
              {vehicle.representativeModel}
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 py-3 border-y border-[#DDE5DF] text-xs">
            <div className="flex items-center gap-2 text-[#14211F] font-semibold">
              <Users className="w-4 h-4 text-[#326B55] shrink-0" aria-hidden="true" />
              <span>{vehicle.capacity}</span>
            </div>
            <div className="flex items-center gap-2 text-[#52615B]">
              <Snowflake className="w-4 h-4 text-[#326B55] shrink-0" aria-hidden="true" />
              <span>{vehicle.acConcept}</span>
            </div>
            <div className="col-span-2 flex items-center gap-2 text-[#52615B]">
              <Luggage className="w-4 h-4 text-[#326B55] shrink-0" aria-hidden="true" />
              <span>Luggage: {vehicle.luggage}</span>
            </div>
          </div>

          <ul className="mt-4 space-y-1.5">
            {vehicle.suitableFor.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[13.5px] text-[#52615B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFC247] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-1">
        <a
          href="#contact"
          className="w-full inline-flex items-center justify-between min-h-[44px] px-4 rounded-[8px] border border-[#DDE5DF] bg-[#F8F7F2] group-hover:bg-[#14211F] group-hover:text-white group-hover:border-[#14211F] text-[#14211F] font-display font-semibold text-[13.5px] transition-colors duration-200"
        >
          <span>Explore This Vehicle</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
