import React from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import RouteCard from '../components/RouteCard';
import DemoNotice from '../components/DemoNotice';
import { FEATURED_ROUTE, POPULAR_ROUTES } from '../data/routes';

export default function PopularRoutes() {
  return (
    <section id="routes" className="rovanta-section bg-white border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Connecting People and Places"
            title="Popular Roads. Memorable Journeys."
            description="Explore sample intercity travel routes connecting prominent cities, business centres, airports and leisure destinations."
          />
        </div>

        {/* Featured Route Card: Coimbatore -> Bengaluru */}
        <article
          className="group mb-8 rounded-[18px] overflow-hidden border border-[#DDE5DF] bg-[#14211F] text-white grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_46px_-16px_rgba(20,33,31,0.18)]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[320px] overflow-hidden bg-[#182622]">
            <img
              src={FEATURED_ROUTE.image}
              alt={FEATURED_ROUTE.alt}
              loading="lazy"
              className="w-full h-full object-cover automotive-image-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/75 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 rounded-[7px] bg-[#FFC247] px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#14211F]">
              Featured Corridor
            </span>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-[#21443A] px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.1em] text-[#A9C7B8]">
                {FEATURED_ROUTE.category}
              </span>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                  {FEATURED_ROUTE.from}
                </h3>
                <ArrowRight className="w-6 h-6 text-[#FFC247]" aria-hidden="true" />
                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#FFC247]">
                  {FEATURED_ROUTE.to}
                </h3>
              </div>

              <div className="mt-5 flex items-center gap-2.5" aria-hidden="true">
                <MapPin className="w-4 h-4 text-[#FFC247] shrink-0" />
                <span className="flex-1 route-dash-line" />
                <MapPin className="w-4 h-4 text-[#A9C7B8] shrink-0" />
              </div>

              <p className="mt-5 text-[15px] text-[#B9C8C0] leading-relaxed">
                {FEATURED_ROUTE.summary}
              </p>
            </div>

            <div className="mt-7">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[9px] bg-[#FFC247] hover:bg-[#f5b432] text-[#14211F] font-display font-bold text-sm transition-colors group/btn"
              >
                <span>Enquire About This Route</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </article>

        {/* Supporting Route Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {POPULAR_ROUTES.map((route, idx) => (
            <RouteCard key={`${route.from}-${route.to}`} route={route} index={idx} />
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice text="Illustrative routes only. Actual service coverage and availability are not verified." />
        </div>
      </div>
    </section>
  );
}
