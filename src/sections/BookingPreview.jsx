import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeftRight,
  Clock,
  Plane,
  MapPin,
  MapPinned,
  CalendarDays,
  CarFront,
  Users,
} from 'lucide-react';
import DemoNotice from '../components/DemoNotice';
import { BOOKING_CITIES, BOOKING_VEHICLES } from '../data/brand';

const JOURNEY_TABS = [
  { id: 'one-way', label: 'One Way', icon: ArrowRight },
  { id: 'round-trip', label: 'Round Trip', icon: ArrowLeftRight },
  { id: 'local-rental', label: 'Local Rental', icon: Clock },
  { id: 'airport-transfer', label: 'Airport Transfer', icon: Plane },
];

export default function BookingPreview() {
  const [selectedTab, setSelectedTab] = useState('one-way');

  return (
    <section
      id="booking-preview"
      className="relative z-20 bg-white pt-10 sm:pt-12 pb-12 sm:pb-16"
      aria-labelledby="booking-preview-heading"
    >
      <div className="rovanta-container">
        <div
          className="rounded-[18px] bg-white border border-[#DDE5DF] shadow-[0_24px_56px_-16px_rgba(16,25,23,0.12)] p-6 sm:p-8 lg:p-10"
          data-aos="fade-up"
        >
          {/* Header & Journey Type Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#DDE5DF]">
            <div>
              <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#21443A]">
                <span className="w-2 h-2 rounded-full bg-[#FFC247]" aria-hidden="true" />
                <span>Interactive UI Showcase</span>
              </span>
              <h2
                id="booking-preview-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#14211F]"
              >
                Where Are We Going Today?
              </h2>
              <p className="mt-1.5 text-[15px] text-[#52615B]">
                Choose a journey type and explore a sample cab booking experience.
              </p>
            </div>

            {/* Presentation-only Journey Type Tabs */}
            <div
              role="tablist"
              aria-label="Sample journey type selector"
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
            >
              {JOURNEY_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = selectedTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-[9px] font-display text-[13.5px] font-semibold border transition-all duration-200 ${
                      active
                        ? 'bg-[#14211F] text-white border-[#14211F]'
                        : 'bg-[#F8F7F2] text-[#52615B] border-[#DDE5DF] hover:border-[#21443A]/40 hover:text-[#14211F]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${active ? 'text-[#FFC247]' : 'text-[#21443A]'}`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Read-only / Disabled Form Preview */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-4 items-end"
            aria-label="Demonstration cab booking preview fields"
          >
            {/* Pickup Location */}
            <div>
              <label
                htmlFor="demo-pickup-city"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2"
              >
                Pickup Location
              </label>
              <div className="relative">
                <MapPin
                  className="w-4 h-4 text-[#21443A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="demo-pickup-city"
                  disabled
                  defaultValue=""
                  aria-disabled="true"
                  className="w-full h-[48px] pl-10 pr-3 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] cursor-not-allowed appearance-none"
                >
                  <option value="">Select pickup city</option>
                  {BOOKING_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Drop Location */}
            <div>
              <label
                htmlFor="demo-drop-city"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2"
              >
                Drop Location
              </label>
              <div className="relative">
                <MapPinned
                  className="w-4 h-4 text-[#21443A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="demo-drop-city"
                  disabled
                  defaultValue=""
                  aria-disabled="true"
                  className="w-full h-[48px] pl-10 pr-3 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] cursor-not-allowed appearance-none"
                >
                  <option value="">Select destination</option>
                  {BOOKING_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pickup Date */}
            <div>
              <label
                htmlFor="demo-pickup-date"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2"
              >
                Pickup Date
              </label>
              <div className="relative">
                <CalendarDays
                  className="w-4 h-4 text-[#21443A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="demo-pickup-date"
                  type="text"
                  readOnly
                  value=""
                  placeholder="Choose travel date"
                  aria-readonly="true"
                  className="w-full h-[48px] pl-10 pr-3 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                />
              </div>
            </div>

            {/* Pickup Time */}
            <div>
              <label
                htmlFor="demo-pickup-time"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2"
              >
                Pickup Time
              </label>
              <div className="relative">
                <Clock
                  className="w-4 h-4 text-[#21443A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="demo-pickup-time"
                  type="text"
                  readOnly
                  value=""
                  placeholder="Choose pickup time"
                  aria-readonly="true"
                  className="w-full h-[48px] pl-10 pr-3 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                />
              </div>
            </div>

            {/* Vehicle Type */}
            <div>
              <label
                htmlFor="demo-vehicle-type"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2"
              >
                Vehicle Type
              </label>
              <div className="relative">
                <CarFront
                  className="w-4 h-4 text-[#21443A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="demo-vehicle-type"
                  disabled
                  defaultValue=""
                  aria-disabled="true"
                  className="w-full h-[48px] pl-10 pr-3 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] cursor-not-allowed appearance-none"
                >
                  <option value="">Select your vehicle</option>
                  {BOOKING_VEHICLES.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Passengers */}
            <div>
              <label
                htmlFor="demo-passengers"
                className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2"
              >
                Passengers
              </label>
              <div className="relative">
                <Users
                  className="w-4 h-4 text-[#21443A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="demo-passengers"
                  type="text"
                  readOnly
                  value=""
                  placeholder="Select passenger count"
                  aria-readonly="true"
                  className="w-full h-[48px] pl-10 pr-3 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                />
              </div>
            </div>

            {/* Primary CTA — scrolls to fleet section */}
            <div className="md:col-span-2 xl:col-span-1">
              <a
                href="#fleet"
                className="w-full inline-flex items-center justify-center gap-2 h-[48px] px-4 rounded-[9px] bg-[#FFC247] hover:bg-[#f5b432] text-[#14211F] font-display font-bold text-sm transition-colors group"
              >
                <span>Explore Cab Options</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </form>

          {/* Mandatory Disclaimer */}
          <div className="mt-5">
            <DemoNotice text="Booking interface preview — demonstration only. No actual reservations are processed." />
          </div>
        </div>
      </div>
    </section>
  );
}
