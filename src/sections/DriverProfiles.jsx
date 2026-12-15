import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DriverCard from '../components/DriverCard';
import DemoNotice from '../components/DemoNotice';
import { DRIVER_PROFILES } from '../data/drivers';

export default function DriverProfiles() {
  return (
    <section id="drivers" className="rovanta-section bg-white border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            eyebrow="The People Behind the Wheel"
            title="Professional Service. A Human Touch."
            description="A comfortable journey is influenced not only by the vehicle but also by communication, courtesy and responsible driving. This section demonstrates how a transportation business could present its professional driver network."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DRIVER_PROFILES.map((driver, idx) => (
            <DriverCard key={driver.name} driver={driver} index={idx} />
          ))}
        </div>

        <div className="mt-8">
          <DemoNotice text="Fictional sample driver profiles — for website demonstration only. Photographed individuals are illustrative stock models and not actual drivers employed by LEO Cabs." />
        </div>
      </div>
    </section>
  );
}
