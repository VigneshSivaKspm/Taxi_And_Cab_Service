import React from 'react';
import { Clock, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FareCard from '../components/FareCard';
import DemoNotice from '../components/DemoNotice';
import {
  FARE_TABLE,
  FARE_COMPONENTS,
  LOCAL_RENTAL_PACKAGES,
} from '../data/fares';

export default function FareInformation() {
  return (
    <section id="fares" className="rovanta-section bg-[#F8F7F2] border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Clarity Before Every Journey"
            title="Understand Your Ride. Understand Your Fare."
            description="Present how a professional taxi service might communicate vehicle categories and journey-based pricing clearly."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Static Demonstration Fare Table (Desktop) & Stacked Cards (Mobile) */}
          <div className="lg:col-span-7 space-y-6" data-aos="fade-up">
            {/* Desktop & Tablet Accessible Table */}
            <div className="hidden md:block rounded-[16px] bg-white border border-[#DDE5DF] overflow-hidden shadow-[0_12px_32px_-12px_rgba(20,33,31,0.08)]">
              <div className="px-6 py-4 bg-[#14211F] text-white flex items-center justify-between">
                <h3 className="font-display text-base font-bold">
                  Illustrative Per-Kilometre Fare Examples
                </h3>
                <span className="rounded bg-[#FFC247] px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#14211F]">
                  Demo Examples
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#EDF4EF] border-b border-[#DDE5DF] text-xs font-display font-bold uppercase tracking-[0.08em] text-[#21443A]">
                      <th scope="col" className="py-3.5 px-6">
                        Vehicle Category
                      </th>
                      <th scope="col" className="py-3.5 px-6">
                        One-Way Example
                      </th>
                      <th scope="col" className="py-3.5 px-6">
                        Round-Trip Example
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE5DF]">
                    {FARE_TABLE.map((row) => (
                      <tr
                        key={row.category}
                        className="hover:bg-[#F8F7F2]/80 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <span className="block font-display font-bold text-[15.5px] text-[#14211F]">
                            {row.category}
                          </span>
                          <span className="text-xs text-[#67766E]">{row.note}</span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center rounded-[7px] bg-[#FFF3D5] px-3 py-1 font-display text-lg font-extrabold text-[#14211F]">
                            {row.oneWay}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="font-display text-lg font-bold text-[#21443A]">
                            {row.roundTrip}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
              {FARE_TABLE.map((row) => (
                <FareCard key={row.category} fare={row} />
              ))}
            </div>

            {/* Mandatory Pricing Disclaimer directly below fare information */}
            <DemoNotice text="All displayed fares and rental packages are fictional examples for website demonstration. They are not actual quotations, live prices, confirmed offers or available bookings. Additional charges and pricing conditions may vary in real-world services." />
          </div>

          {/* Right: Fare Components & Local Rental Illustrations */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up" data-aos-delay="120">
            {/* Local Hourly Rental Illustrations */}
            <div className="rounded-[16px] bg-white border border-[#DDE5DF] p-6 shadow-[0_12px_32px_-12px_rgba(20,33,31,0.08)]">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-[8px] bg-[#FFF3D5] text-[#14211F] flex items-center justify-center">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#14211F]">
                    Local Rental Illustrations
                  </h3>
                  <p className="text-xs text-[#67766E]">
                    Sample duration and distance formats
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {LOCAL_RENTAL_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.packageName}
                    className="rounded-[10px] bg-[#F8F7F2] border border-[#DDE5DF] p-4"
                  >
                    <p className="font-display text-sm font-bold text-[#14211F]">
                      {pkg.packageName}
                    </p>
                    <div className="mt-2 flex items-baseline justify-between gap-2 text-xs text-[#52615B]">
                      <span className="font-display text-base font-extrabold text-[#21443A]">
                        {pkg.duration}
                      </span>
                      <span className="font-semibold text-[#67766E]">
                        {pkg.distance}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fare Components Panel */}
            <div className="rounded-[16px] bg-[#14211F] text-white p-6">
              <div className="flex items-start gap-2.5 mb-4">
                <Info className="w-5 h-5 text-[#FFC247] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold">
                    Typical Taxi Quotation Components
                  </h3>
                  <p className="mt-1 text-xs text-[#B9C8C0]">
                    Elements a transportation provider may consider when preparing an
                    actual trip quotation:
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-[13.5px] text-[#B9C8C0]">
                {FARE_COMPONENTS.map((comp) => (
                  <li key={comp} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFC247] shrink-0" aria-hidden="true" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
