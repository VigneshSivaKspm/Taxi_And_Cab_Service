import React from 'react';
import SectionHeading from '../components/SectionHeading';
import VehicleCard from '../components/VehicleCard';
import DemoNotice from '../components/DemoNotice';
import { VEHICLE_FLEET } from '../data/vehicles';

export default function Fleet() {
  const featuredVehicle = VEHICLE_FLEET.find((v) => v.featured);
  const gridVehicles = VEHICLE_FLEET.filter((v) => !v.featured);

  return (
    <section id="fleet" className="rovanta-section bg-white border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Find Your Perfect Ride"
            title="The Right Vehicle. For Every Kind of Journey."
            description="Explore carefully presented vehicle categories for individual travel, family journeys, executive transportation and group outings."
          />
          <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#326B55] bg-[#EDF4EF] border border-[#DDE5DF] rounded-[8px] px-4 py-2.5 self-start lg:self-auto">
            7 Illustrative Vehicle Categories
          </p>
        </div>

        {/* Flagship MPV Showcase Card */}
        {featuredVehicle && (
          <div className="mb-8">
            <VehicleCard vehicle={featuredVehicle} index={0} />
          </div>
        )}

        {/* Supporting Automotive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridVehicles.map((vehicle, idx) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={idx + 1} />
          ))}
        </div>

        {/* Mandatory Fleet Disclaimer */}
        <div className="mt-8">
          <DemoNotice text="Vehicle models, capacities and specifications are illustrative. Actual seating, luggage capacity, features and availability depend on the individual vehicle configuration." />
        </div>
      </div>
    </section>
  );
}
