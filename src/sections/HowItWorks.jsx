import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DynamicIcon from '../components/DynamicIcon';

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Journey',
    description:
      'Select a travel concept such as one-way, round trip, local rental or airport transfer.',
    icon: 'Route',
  },
  {
    number: '02',
    title: 'Find the Right Vehicle',
    description:
      'Explore suitable vehicle categories based on passenger count and luggage requirements.',
    icon: 'CarFront',
  },
  {
    number: '03',
    title: 'Review Your Travel Details',
    description:
      'Understand the proposed pickup location, destination, schedule and fare components.',
    icon: 'ClipboardList',
  },
  {
    number: '04',
    title: 'Get Ready to Travel',
    description:
      'Discover how a professionally organised journey could be prepared.',
    icon: 'MapPinned',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="rovanta-section bg-[#F8F7F2] border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="mb-14">
          <SectionHeading
            align="center"
            eyebrow="Simple From Start to Destination"
            title="Your Journey in Four Simple Steps."
            description="A static illustration showing how a customer journey can be organised clearly from initial planning through departure."
          />
        </div>

        <div className="relative">
          {/* Connecting horizontal dashed road graphic on desktop */}
          <div
            className="hidden lg:block absolute top-10 left-[10%] right-[10%] route-dash-line z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6">
            {STEPS.map((step, idx) => (
              <div
                key={step.number}
                className="relative flex lg:flex-col items-start lg:items-center lg:text-center gap-5 lg:gap-0"
                data-aos="fade-up"
                data-aos-delay={idx * 90}
              >
                {/* Vertical dashed connector on mobile */}
                {idx < STEPS.length - 1 && (
                  <div
                    className="lg:hidden absolute left-[23px] top-14 bottom-[-24px] route-dash-line-vertical"
                    aria-hidden="true"
                  />
                )}

                {/* Amber Circular Marker */}
                <div className="relative z-10 w-12 h-12 lg:w-20 lg:h-20 rounded-full bg-[#FFC247] border-4 border-[#F8F7F2] shadow-sm flex items-center justify-center shrink-0">
                  <DynamicIcon
                    name={step.icon}
                    className="w-5 h-5 lg:w-7 lg:h-7 text-[#14211F]"
                  />
                </div>

                {/* Step Content Card */}
                <div className="flex-1 lg:mt-6 rounded-[14px] bg-white border border-[#DDE5DF] p-5 sm:p-6 w-full shadow-[0_10px_28px_-14px_rgba(20,33,31,0.08)]">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#21443A]/25 block">
                    {step.number}
                  </span>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#14211F]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#52615B] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
