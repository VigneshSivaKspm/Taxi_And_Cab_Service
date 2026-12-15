import React from 'react';
import { CheckCircle2, BriefcaseBusiness } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';

const CORPORATE_SOLUTIONS = [
  'Executive Cab Services',
  'Airport Transfers',
  'Employee Transportation Concepts',
  'Client Pickup & Drop',
  'Corporate Event Transportation',
  'Business Meeting Travel',
  'Multi-City Business Journeys',
  'Group Transportation',
];

const SUPPORTING_HIGHLIGHTS = [
  {
    title: 'Professional Presentation',
    description:
      'Clean vehicle and service presentation suitable for business environments.',
  },
  {
    title: 'Flexible Planning',
    description:
      'Transportation concepts for different schedules and group requirements.',
  },
  {
    title: 'Structured Communication',
    description:
      'Clear presentation of journey details, vehicle categories and illustrative quotation requirements.',
  },
];

export default function CorporateTravel() {
  return (
    <section id="corporate" className="rovanta-section bg-[#21443A] text-white overflow-hidden">
      <div className="rovanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Executive Photography */}
          <div className="lg:col-span-6" data-aos="fade-right" data-aos-duration="900">
            <div className="relative rounded-[18px] overflow-hidden border border-white/15 shadow-[0_24px_54px_-18px_rgba(16,25,23,0.45)] aspect-[4/3] bg-[#14211F]">
              <img
                src="/images/corporate/executive-sedan.jpg"
                alt="Illustrative dark executive sedan outside a contemporary urban corporate setting"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-[10px] bg-[#101917]/85 backdrop-blur-sm border border-white/15 px-4 py-3 flex items-center gap-3">
                <BriefcaseBusiness className="w-5 h-5 text-[#FFC247] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-white">
                    Corporate Mobility Concept
                  </p>
                  <p className="text-xs text-[#B9C8C0]">
                    Illustrative executive travel presentation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right B2B Content */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left" data-aos-duration="900">
            <SectionHeading
              dark
              eyebrow="Mobility for Modern Businesses"
              title="Business Travel. Professionally Presented."
              description="Explore transportation concepts designed around business schedules, executive requirements, employee movement and organised corporate travel."
            />

            {/* 8 Corporate Solutions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CORPORATE_SOLUTIONS.map((solution) => (
                <div
                  key={solution}
                  className="flex items-center gap-2.5 rounded-[9px] bg-[#18332B] border border-white/10 px-3.5 py-2.5 text-sm font-medium text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FFC247] shrink-0" aria-hidden="true" />
                  <span>{solution}</span>
                </div>
              ))}
            </div>

            {/* Supporting Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {SUPPORTING_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[10px] bg-[#101917]/40 border border-white/10 p-4"
                >
                  <h3 className="font-display text-sm font-bold text-[#FFC247]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#B9C8C0] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <PrimaryButton href="#contact">Explore Corporate Travel</PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
