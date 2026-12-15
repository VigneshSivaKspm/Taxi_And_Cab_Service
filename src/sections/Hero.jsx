import React from 'react';
import {
  Route,
  ArrowRight,
  Plane,
  CarFront,
  MapPin,
  Sparkles,
} from 'lucide-react';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';

const HERO_HIGHLIGHTS = [
  { label: 'One-Way & Round Trips', icon: Route },
  { label: 'Airport & Outstation Travel', icon: Plane },
  { label: 'Comfortable Vehicle Options', icon: CarFront },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#F8F7F2] overflow-hidden border-b border-[#DDE5DF]"
    >
      {/* Subtle architectural road ribbon background decoration */}
      <svg
        className="absolute right-0 top-0 h-full w-full lg:w-[64%] pointer-events-none select-none opacity-60"
        viewBox="0 0 900 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M120 720C210 510 380 410 560 320C720 240 830 140 900 0"
          stroke="#DDE5DF"
          strokeWidth="64"
        />
        <path
          d="M120 720C210 510 380 410 560 320C720 240 830 140 900 0"
          stroke="#FFC247"
          strokeWidth="2.5"
          strokeDasharray="16 18"
        />
      </svg>

      <div className="relative z-10 rovanta-container py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Area (~43% = 5 of 12 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-2.5 rounded-[7px] bg-white border border-[#DDE5DF] px-3.5 py-2 shadow-xs"
              data-aos="fade-down"
              data-aos-duration="650"
            >
              <span className="w-2 h-2 rounded-full bg-[#FFC247]" aria-hidden="true" />
              <Route className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
              <span className="font-display text-[11.5px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#14211F]">
                The Smarter Way to Travel
              </span>
            </div>

            {/* Primary H1 */}
            <h1
              className="hero-headline text-[#14211F]"
              data-aos="fade-up"
              data-aos-duration="850"
            >
              <span className="block">Your Ride.</span>
              <span className="block">Your Road.</span>
              <span className="block text-[#21443A]">Your Way.</span>
            </h1>

            {/* Supporting Description */}
            <p
              className="text-[16px] sm:text-[18px] text-[#52615B] leading-relaxed max-w-xl"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              From everyday city rides to long-distance adventures, discover
              comfortable cab services designed around your destination, schedule
              and travel preferences.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
              data-aos="fade-up"
              data-aos-duration="750"
              data-aos-delay="200"
            >
              <PrimaryButton href="#booking-preview">Book Your Ride</PrimaryButton>
              <SecondaryButton href="#fleet">Explore Our Fleet</SecondaryButton>
            </div>

            {/* Hero Service Highlights */}
            <div className="pt-4 border-t border-[#DDE5DF] grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
              {HERO_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#14211F]"
                    data-aos="fade-up"
                    data-aos-delay={240 + idx * 70}
                  >
                    <span className="w-8 h-8 rounded-[7px] bg-[#EDF4EF] text-[#21443A] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Automotive Visual Area (~57% = 7 of 12 cols) */}
          <div className="lg:col-span-7 relative">
            {/* Subtle amber accent block behind composition */}
            <div
              className="hidden sm:block absolute -top-4 -right-4 w-32 h-32 rounded-[16px] bg-[#FFC247]/35 -z-0"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute -bottom-5 left-10 w-44 h-3 rounded-full bg-[#21443A]/15 -z-0"
              aria-hidden="true"
            />

            <div
              className="relative z-10 lg:-mr-6 xl:-mr-12"
              data-aos="fade-left"
              data-aos-duration="1000"
            >
              <div className="relative rounded-[20px] overflow-hidden shadow-[0_24px_56px_-18px_rgba(16,25,23,0.22)] border border-[#DDE5DF] bg-[#EDEBE4] aspect-[16/10]">
                <img
                  src="/images/hero/hero-mpv.jpg"
                  alt="Illustrative pearl-white premium MPV on an open highway representing LEO Cabs intercity comfort"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#101917]/35 via-transparent to-transparent" />

                {/* Secondary Visual Label */}
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 inline-flex items-center gap-2 rounded-[8px] bg-[#101917]/85 backdrop-blur-sm text-white px-3.5 py-2 border border-white/15">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFC247]" aria-hidden="true" />
                  <span className="font-display text-xs font-semibold tracking-wide">
                    Comfort for Every Kilometre
                  </span>
                </div>
              </div>

              {/* Supporting Hero Route Card */}
              <div
                className="mt-4 sm:mt-0 sm:absolute sm:bottom-5 sm:left-5 rounded-[14px] bg-white/95 backdrop-blur-sm border border-[#DDE5DF] px-5 py-4 shadow-[0_16px_36px_-12px_rgba(16,25,23,0.2)] max-w-xs"
                data-aos="fade-up"
                data-aos-duration="900"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#326B55]">
                    Intercity Travel Concept
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#FFC247]" aria-hidden="true" />
                </div>

                <div className="mt-2 flex items-center gap-2 font-display font-bold text-[16px] text-[#14211F]">
                  <span>Coimbatore</span>
                  <ArrowRight className="w-4 h-4 text-[#FFC247]" aria-hidden="true" />
                  <span>Bengaluru</span>
                </div>

                <div className="mt-2.5 flex items-center gap-2" aria-hidden="true">
                  <MapPin className="w-3.5 h-3.5 text-[#21443A] shrink-0" />
                  <span className="flex-1 route-dash-line" />
                  <MapPin className="w-3.5 h-3.5 text-[#FFC247] shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
