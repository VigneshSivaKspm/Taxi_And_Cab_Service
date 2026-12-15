import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FeatureItem from '../components/FeatureItem';

const ADVANTAGES = [
  {
    title: 'Transparent Fare Presentation',
    description:
      'Clearly organised fare information that helps passengers understand potential journey costs and applicable charges.',
    icon: 'ReceiptText',
  },
  {
    title: 'Suitable Vehicle Choices',
    description:
      'Different vehicle categories for individual passengers, families, executives and larger groups.',
    icon: 'CarFront',
  },
  {
    title: 'Doorstep Travel Concept',
    description:
      'Convenient pickup and drop arrangements designed around passenger requirements.',
    icon: 'MapPinHouse',
  },
  {
    title: 'Flexible Journey Types',
    description:
      'One-way, round-trip, airport and local rental concepts for different travel occasions.',
    icon: 'Route',
  },
  {
    title: 'Comfort-Focused Travel',
    description:
      'Thoughtful consideration of seating, luggage requirements and long-distance travel comfort.',
    icon: 'Armchair',
  },
  {
    title: 'Professional Driver Service Concept',
    description:
      'A transportation experience that emphasises responsible driving, courtesy and clear communication.',
    icon: 'UserRoundCheck',
  },
  {
    title: 'Family-Friendly Transportation',
    description:
      'Travel arrangements that consider children, senior citizens and group requirements.',
    icon: 'Users',
  },
  {
    title: 'Organised Travel Assistance',
    description:
      'A clear communication concept for discussing vehicle requirements, journey details and pickup arrangements.',
    icon: 'Headset',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-leo" className="rovanta-section bg-[#F8F7F2] border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Lifestyle Photo + Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div data-aos="fade-left" data-aos-duration="800">
              <SectionHeading
                eyebrow="Designed Around Your Journey"
                title="The Details That Make Every Ride Better."
                description="Explore how a thoughtfully structured cab service organises comfort, clarity and passenger convenience across every mile."
              />
            </div>

            <div
              className="relative rounded-[18px] overflow-hidden border border-[#DDE5DF] shadow-[0_18px_44px_-16px_rgba(20,33,31,0.16)] aspect-[4/3] bg-white"
              data-aos="fade-right"
              data-aos-duration="900"
            >
              <img
                src="/images/about/family-mpv-home.jpg"
                alt="Illustrative white passenger SUV outside a clean residential hospitality setting"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-[6px] bg-[#101917]/80 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#B9C8C0]">
                Illustrative Lifestyle Imagery
              </span>
            </div>
          </div>

          {/* Right 8 Competitive Advantages */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ADVANTAGES.map((item, idx) => (
              <FeatureItem key={item.title} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
