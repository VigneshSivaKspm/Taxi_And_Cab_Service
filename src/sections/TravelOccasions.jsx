import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { TRAVEL_OCCASIONS } from '../data/occasions';

export default function TravelOccasions() {
  const family = TRAVEL_OCCASIONS[0];
  const airport = TRAVEL_OCCASIONS[1];
  const supporting = TRAVEL_OCCASIONS.slice(2);

  return (
    <section id="occasions" className="rovanta-section bg-white border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Life Has Many Destinations"
            title="Whatever the Occasion, There's a Ride for It."
            description="Discover six distinct travel occasions illustrating how passengers use local, airport, highway and group cab services."
          />
        </div>

        {/* Asymmetric Editorial Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Large Family Vacations Card */}
          <article
            className="group relative lg:col-span-7 rounded-[18px] overflow-hidden min-h-[340px] sm:min-h-[420px] border border-[#DDE5DF] bg-[#14211F]"
            data-aos="fade-up"
          >
            <img
              src={family.image}
              alt={family.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover automotive-image-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/90 via-[#101917]/35 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
              <span className="inline-block w-fit rounded-[6px] bg-[#FFC247] px-2.5 py-1 font-display text-xs font-bold text-[#14211F] mb-3">
                Scenario {family.number}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                {family.title}
              </h3>
              <p className="mt-2 text-[15px] text-[#E5EDE8] max-w-lg">
                {family.description}
              </p>
            </div>
          </article>

          {/* Wide / Tall Airport Journeys Card */}
          <article
            className="group relative lg:col-span-5 rounded-[18px] overflow-hidden min-h-[320px] sm:min-h-[420px] border border-[#DDE5DF] bg-[#14211F]"
            data-aos="zoom-in"
            data-aos-delay="80"
          >
            <img
              src={airport.image}
              alt={airport.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover automotive-image-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/90 via-[#101917]/35 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
              <span className="inline-block w-fit rounded-[6px] bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-1 font-display text-xs font-bold text-[#FFC247] mb-3">
                Scenario {airport.number}
              </span>
              <h3 className="font-display text-2xl font-extrabold">
                {airport.title}
              </h3>
              <p className="mt-2 text-[14.5px] text-[#E5EDE8]">
                {airport.description}
              </p>
            </div>
          </article>

          {/* Four Supporting Lifestyle Cards */}
          {supporting.map((item, idx) => (
            <article
              key={item.number}
              className="group relative sm:col-span-6 lg:col-span-3 rounded-[16px] overflow-hidden min-h-[280px] border border-[#DDE5DF] bg-[#14211F]"
              data-aos="fade-up"
              data-aos-delay={Math.min((idx + 1) * 60, 240)}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover automotive-image-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/92 via-[#101917]/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 text-white">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFC247]">
                  Scenario {item.number}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#D2DDD7] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
