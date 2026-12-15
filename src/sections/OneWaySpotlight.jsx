import React from 'react';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';

const HIGHLIGHTS = [
  'Single-Direction Travel',
  'Clear Journey Details',
  'Suitable Vehicle Selection',
  'Transparent Fare Structure',
];

export default function OneWaySpotlight() {
  return (
    <section id="one-way" className="rovanta-section bg-[#101917] text-white overflow-hidden">
      <div className="rovanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              dark
              eyebrow="Go One Way. Travel Smarter."
              title="One Destination. One Thoughtfully Planned Ride."
              description="A one-way cab concept is designed around transportation from your pickup point to your chosen destination without automatically including a return journey. Explore a convenient alternative for relocation, airport transfers, business travel and family visits."
            />

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-[10px] bg-[#172521] border border-[#31413A] px-4 py-3 text-sm font-medium text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FFC247] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Fare Comparison Illustration */}
            <div className="pt-2 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className="rounded-[12px] bg-[#21443A] border border-[#A9C7B8]/35 p-5"
                  data-aos="fade-up"
                  data-aos-delay="80"
                >
                  <span className="inline-block rounded bg-[#FFC247] px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#14211F]">
                    Single-Direction
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                    One-Way Journey
                  </h3>
                  <p className="mt-1 text-sm text-[#B9C8C0]">
                    Pickup to destination.
                  </p>
                </div>

                <div
                  className="rounded-[12px] bg-[#16221E] border border-[#31413A] p-5"
                  data-aos="fade-up"
                  data-aos-delay="150"
                >
                  <span className="inline-block rounded bg-[#31413A] px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#B9C8C0]">
                    Return Included
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                    Round Trip Journey
                  </h3>
                  <p className="mt-1 text-sm text-[#B9C8C0]">
                    Pickup to destination and return.
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#B9C8C0]/80">
                Journey comparison is illustrative. Actual fare structures vary by
                provider and trip conditions.
              </p>
            </div>

            <div className="pt-2">
              <PrimaryButton href="#routes">Explore One-Way Cab Options</PrimaryButton>
            </div>
          </div>

          {/* Right Golden-Hour Highway Visual & Route Illustration */}
          <div className="lg:col-span-6 space-y-5">
            <div
              className="rounded-[18px] overflow-hidden border border-[#31413A] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.5)] aspect-[16/10] bg-[#182622]"
              data-aos="fade-left"
              data-aos-duration="950"
            >
              <img
                src="/images/routes/golden-hour-sedan.jpg"
                alt="Illustrative white sedan travelling on an open highway during golden hour"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Route Illustration */}
            <div
              className="rounded-[14px] bg-[#16221E] border border-[#31413A] p-5 sm:p-6"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="flex items-center justify-between gap-4 text-sm font-display font-bold text-white">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FFC247]" aria-hidden="true" />
                  <span>Pickup City</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#A9C7B8]" aria-hidden="true" />
                <div className="flex items-center gap-2">
                  <span>Destination City</span>
                  <MapPin className="w-4 h-4 text-[#FFC247]" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#FFC247] shrink-0" />
                <span className="flex-1 route-dash-line" />
                <span className="w-3 h-3 rounded-full border-2 border-[#FFC247] bg-[#101917] shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
