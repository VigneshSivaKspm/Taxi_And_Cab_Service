import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { CAB_SERVICES } from '../data/services';

export default function Services() {
  const featuredServices = CAB_SERVICES.filter((s) => s.featured);
  const supportingServices = CAB_SERVICES.filter((s) => !s.featured);

  return (
    <section id="services" className="rovanta-section bg-[#F8F7F2] border-t border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="A Ride for Every Requirement"
            title="Different Journeys. One Comfortable Experience."
            description="From quick city transfers to long-distance family journeys, explore a complete range of demonstration cab services designed for different transportation needs."
          />
          <p className="text-xs sm:text-[13px] font-medium text-[#67766E] max-w-xs">
            All ten cab service categories represent static demonstration concepts for
            intercity, local and business travel presentation.
          </p>
        </div>

        {/* Two Large Featured Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {featuredServices.map((service, idx) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={idx}
              variant="featured"
            />
          ))}
        </div>

        {/* Eight Compact Supporting Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {supportingServices.map((service, idx) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={idx}
              variant="compact"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
