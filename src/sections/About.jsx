import React from 'react';
import { CheckCircle2, Compass, Target } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';

const CORE_HIGHLIGHTS = [
  'Flexible Travel Concepts',
  'Passenger-Focused Service',
  'Transparent Fare Presentation',
  'Diverse Vehicle Categories',
];

export default function About() {
  return (
    <section id="about" className="rovanta-section bg-white">
      <div className="rovanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Photo Composition */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-12">
            {/* Subtle amber decorative border accent */}
            <div
              className="hidden sm:block absolute top-5 left-5 right-10 bottom-16 rounded-[18px] border-2 border-[#FFC247] pointer-events-none"
              aria-hidden="true"
            />

            <div
              className="relative z-10 sm:pr-8"
              data-aos="fade-right"
              data-aos-duration="900"
            >
              <div className="rounded-[18px] overflow-hidden border border-[#DDE5DF] shadow-[0_18px_44px_-16px_rgba(20,33,31,0.16)] bg-[#F8F7F2] aspect-[4/3]">
                <img
                  src="/images/about/driver-sedan.jpg"
                  alt="Illustrative photograph of a uniformed chauffeur standing beside a clean executive sedan"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Secondary Supporting Photograph */}
            <div
              className="relative z-20 mt-4 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 w-full sm:w-[56%] rounded-[14px] overflow-hidden border-4 border-white shadow-[0_18px_40px_-14px_rgba(16,25,23,0.25)] bg-[#EDF4EF] aspect-[16/10]"
              data-aos="fade-up"
              data-aos-duration="850"
            >
              <img
                src="/images/about/passengers-travel.jpg"
                alt="Illustrative family passengers inside a vehicle preparing for an outstation journey"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2.5 right-2.5 rounded bg-[#101917]/80 px-2 py-0.5 text-[10.5px] font-medium text-white">
                Illustrative Imagery
              </span>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="lg:col-span-6" data-aos="fade-left" data-aos-duration="850">
            <SectionHeading
              eyebrow="More Than Just a Ride"
              title="Good Roads Begin With Better Travel Experiences."
              description="At LEO Cabs, our fictional transportation concept is built around a simple idea: every journey deserves thoughtful planning, comfortable travel and clear communication."
            />

            <p className="mt-4 text-[15.5px] text-[#52615B] leading-relaxed">
              Whether travelling for work, visiting family, catching a flight or
              exploring a new destination, our demonstration services showcase a modern
              approach to local and intercity cab transportation.
            </p>

            {/* Mission & Vision */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[12px] bg-[#F8F7F2] border border-[#DDE5DF] p-5">
                <div className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#14211F]">
                  <Target className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
                  <span>Mission</span>
                </div>
                <p className="mt-2 text-sm text-[#52615B] leading-relaxed">
                  To represent convenient, comfortable and transparent transportation
                  experiences that fit the needs of everyday travellers.
                </p>
              </div>

              <div className="rounded-[12px] bg-[#EDF4EF] border border-[#DDE5DF] p-5">
                <div className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#14211F]">
                  <Compass className="w-4 h-4 text-[#21443A]" aria-hidden="true" />
                  <span>Vision</span>
                </div>
                <p className="mt-2 text-sm text-[#52615B] leading-relaxed">
                  To showcase a modern mobility experience where travelling between
                  destinations feels simple, organised and dependable.
                </p>
              </div>
            </div>

            {/* Core Highlights */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CORE_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-[14.5px] font-semibold text-[#14211F]"
                  data-aos="fade-up"
                  data-aos-delay={idx * 60}
                >
                  <CheckCircle2 className="w-4 h-4 text-[#326B55] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <PrimaryButton href="#services">Discover Our Services</PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
