import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import DynamicIcon from './DynamicIcon';

export default function ServiceCard({ service, index, variant = 'compact' }) {
  const delay = Math.min(index * 50, 250);

  if (variant === 'featured') {
    return (
      <article
        className="group relative flex flex-col justify-between overflow-hidden rounded-[16px] bg-white border border-[#DDE5DF] shadow-[0_12px_32px_-12px_rgba(20,33,31,0.08)] hover:border-[#21443A]/45 hover:shadow-[0_20px_44px_-14px_rgba(20,33,31,0.14)] transition-all duration-300"
        data-aos="zoom-in"
        data-aos-delay={delay}
      >
        <div className="relative h-56 sm:h-64 overflow-hidden bg-[#EDF4EF]">
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            className="w-full h-full object-cover automotive-image-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/65 via-transparent to-transparent" />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-[7px] bg-[#101917]/85 backdrop-blur-sm px-3 py-1.5 text-xs font-display font-bold text-[#FFC247]">
            <span>{service.number}</span>
            <span className="text-white/50">/</span>
            <span className="text-white font-medium">Featured Service</span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-[#EDF4EF] text-[#21443A]">
                <DynamicIcon name={service.icon} className="w-5 h-5" />
              </div>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#67766E]">
                Service {service.number}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#14211F]">
              {service.title}
            </h3>
            <p className="mt-2.5 text-[15px] text-[#52615B] leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#DDE5DF] flex items-center justify-between">
            <a
              href={service.href}
              className="inline-flex items-center gap-2 text-sm font-display font-semibold text-[#21443A] hover:text-[#14211F] transition-colors"
            >
              <span>Explore Concept</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#FFC247] bg-[#14211F] rounded p-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
      className="group flex flex-col justify-between rounded-[14px] bg-white border border-[#DDE5DF] p-5 sm:p-6 hover:border-[#21443A]/45 hover:shadow-[0_14px_34px_-14px_rgba(20,33,31,0.12)] transition-all duration-300"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-20 h-14 rounded-[9px] overflow-hidden bg-[#EDF4EF] shrink-0 border border-[#DDE5DF]">
            <img
              src={service.image}
              alt={service.alt}
              loading="lazy"
              className="w-full h-full object-cover automotive-image-zoom"
            />
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="font-display text-xs font-bold text-[#67766E]">
              {service.number}
            </span>
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#EDF4EF] text-[#21443A] group-hover:bg-[#FFC247] group-hover:text-[#14211F] transition-colors duration-200">
              <DynamicIcon name={service.icon} className="w-4 h-4" />
            </div>
          </div>
        </div>

        <h3 className="font-display text-[19px] font-bold text-[#14211F]">
          {service.title}
        </h3>
        <p className="mt-2 text-[14.5px] text-[#52615B] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#DDE5DF]/80">
        <a
          href={service.href}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-display font-semibold text-[#21443A] hover:text-[#14211F] transition-colors"
        >
          <span>View Details</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
