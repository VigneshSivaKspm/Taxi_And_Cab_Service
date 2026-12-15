import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DynamicIcon from '../components/DynamicIcon';
import DemoNotice from '../components/DemoNotice';

const SAFETY_FEATURES = [
  {
    number: '01',
    title: 'Clean Vehicle Interiors',
    description:
      'Show the importance of clean seating, organised interiors and a comfortable passenger environment.',
    icon: 'Sparkles',
    image: '/images/safety/clean-interior.jpg',
    alt: 'Illustrative clean and organised multi-purpose vehicle interior cabin',
  },
  {
    number: '02',
    title: 'Responsible Driving',
    description:
      'Present professional driving standards, road awareness and courteous passenger interaction.',
    icon: 'ShieldCheck',
    image: '/images/safety/responsible-driving.jpg',
    alt: 'Illustrative driver seated attentively behind the steering wheel of a modern vehicle',
  },
  {
    number: '03',
    title: 'Comfortable Seating',
    description:
      'Show different passenger seating arrangements for short and long-distance journeys.',
    icon: 'Armchair',
    image: '/images/safety/comfortable-seating.jpg',
    alt: 'Illustrative spacious MPV rear seating row designed for long-distance passenger comfort',
  },
  {
    number: '04',
    title: 'Planned Pickup Arrangements',
    description:
      'Explain the importance of clear pickup locations, schedules and passenger communication.',
    icon: 'CalendarCheck',
    image: '/images/safety/planned-pickup.jpg',
    alt: 'Illustrative executive sedan positioned outside a modern building entrance for pickup',
  },
  {
    number: '05',
    title: 'Luggage Considerations',
    description:
      'Show suitable luggage arrangements depending on passenger count and vehicle configuration.',
    icon: 'Luggage',
    image: '/images/safety/luggage-space.jpg',
    alt: 'Illustrative travel bags neatly arranged inside a clean vehicle luggage compartment',
  },
  {
    number: '06',
    title: 'Vehicle Maintenance Awareness',
    description:
      'Present routine vehicle checks and maintenance as important professional service considerations.',
    icon: 'Wrench',
    image: '/images/safety/vehicle-maintenance.jpg',
    alt: 'Illustrative technician conducting routine vehicle inspection in an automotive bay',
  },
];

export default function SafetyComfort() {
  return (
    <section id="safety-comfort" className="rovanta-section bg-[#101917] text-white">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            dark
            eyebrow="Comfort Meets Responsibility"
            title="A Better Journey Begins With the Little Details."
            description="Explore the comfort and responsible transportation practices that a professionally managed cab service should prioritise."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAFETY_FEATURES.map((feature, idx) => (
            <article
              key={feature.number}
              className="group rounded-[14px] bg-[#16221E] border border-[#31413A] overflow-hidden flex flex-col hover:border-[#A9C7B8]/50 transition-colors duration-200"
              data-aos="zoom-in"
              data-aos-delay={Math.min(idx * 60, 240)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1D2D28]">
                <img
                  src={feature.image}
                  alt={feature.alt}
                  loading="lazy"
                  className="w-full h-full object-cover automotive-image-zoom"
                />
                <span className="absolute top-3 left-3 rounded-[6px] bg-[#101917]/85 px-2.5 py-1 font-display text-xs font-bold text-[#FFC247]">
                  {feature.number}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-[9px] bg-[#21443A] text-[#FFC247] mb-4">
                  <DynamicIcon name={feature.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14.5px] text-[#B9C8C0] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice
            dark
            text="These features represent illustrative service standards. This demonstration does not verify actual vehicles, drivers, inspections, insurance or safety certifications."
          />
        </div>
      </div>
    </section>
  );
}
