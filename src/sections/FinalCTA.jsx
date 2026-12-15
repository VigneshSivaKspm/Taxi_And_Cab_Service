import React from 'react';
import { MapPin } from 'lucide-react';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative bg-[#101917] text-white overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      {/* Background Highway Photograph */}
      <img
        src="/images/backgrounds/final-cta-highway.jpg"
        alt="Illustrative passenger vehicle travelling along an open highway during golden hour"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Refined dark charcoal overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#101917]/92 via-[#101917]/80 to-[#101917]/65"
        aria-hidden="true"
      />

      <div className="relative z-10 rovanta-container">
        <div className="max-w-3xl">
          <div
            className="inline-flex items-center gap-2.5 rounded-[7px] bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-2 mb-5"
            data-aos="fade-down"
            data-aos-duration="650"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFC247]" aria-hidden="true" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FFC247]">
              The Next Road Is Yours
            </span>
          </div>

          <h2
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-white"
            data-aos="fade-up"
            data-aos-duration="900"
          >
            Good Journeys
            <br />
            Begin With LEO.
          </h2>

          <p
            className="mt-5 text-[16px] sm:text-[18px] text-[#D2DDD7] leading-relaxed max-w-2xl"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            From the first kilometre to your final destination, discover a
            transportation experience designed around comfort, convenience and
            thoughtful travel planning.
          </p>

          {/* Subtle directional route line & marker */}
          <div className="mt-6 flex items-center gap-3 max-w-sm" aria-hidden="true">
            <MapPin className="w-4 h-4 text-[#FFC247] shrink-0" />
            <span className="flex-1 route-dash-line" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFC247]" />
          </div>

          <div
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <PrimaryButton href="#booking-preview">Plan Your Next Ride</PrimaryButton>
            <SecondaryButton href="#fleet" dark>
              Explore Our Vehicles
            </SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
