import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Instagram,
  Facebook,
  Youtube,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { BRAND } from '../data/brand';

const CONTACT_HIGHLIGHTS = [
  'Local & Outstation Transportation',
  'Airport Travel Concepts',
  'Family & Group Journey Options',
  'Corporate Transportation',
];

const ENQUIRY_JOURNEY_TYPES = [
  'One Way',
  'Round Trip',
  'Local Rental',
  'Airport Transfer',
  'Corporate Travel',
  'Group Travel',
];

export default function Contact() {
  return (
    <section id="contact" className="rovanta-section bg-[#F8F7F2]">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Let's Talk About Your Journey"
            title="Your Next Destination Starts Here."
            description="Explore how passengers could communicate their travel requirements, preferred vehicle and journey details through a professional cab enquiry experience."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column — Business Information & Static Location Illustration */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <div className="rounded-[18px] bg-[#14211F] text-white p-6 sm:p-8 shadow-[0_18px_46px_-16px_rgba(20,33,31,0.2)] space-y-6">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#FFC247]">
                  {BRAND.name}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold">
                  Demonstration Contact Overview
                </h3>
              </div>

              <div className="space-y-4 text-sm text-[#D2DDD7]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FFC247] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-white">
                      {BRAND.contact.addressTitle}:
                    </p>
                    {BRAND.contact.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#FFC247] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-white">Phone:</p>
                    <p>{BRAND.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#FFC247] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-white">Email:</p>
                    <p>{BRAND.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#FFC247] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-white">
                      {BRAND.contact.hoursLabel}:
                    </p>
                    <p>{BRAND.contact.hoursDays}</p>
                    <p>{BRAND.contact.hoursTime}</p>
                  </div>
                </div>
              </div>

              {/* Supporting Contact Highlights */}
              <div className="pt-5 border-t border-[#31413A] space-y-2.5">
                {CONTACT_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#FFC247] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Demonstration Social Icons */}
              <div className="pt-4 border-t border-[#31413A] flex items-center justify-between gap-4">
                <span className="text-xs text-[#B9C8C0]">
                  Demonstration social icons:
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#1E2E2A] text-[#B9C8C0]"
                    title="Instagram — Demonstration Element"
                    aria-label="Instagram demonstration element"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#1E2E2A] text-[#B9C8C0]"
                    title="Facebook — Demonstration Element"
                    aria-label="Facebook demonstration element"
                  >
                    <Facebook className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#1E2E2A] text-[#B9C8C0]"
                    title="YouTube — Demonstration Element"
                    aria-label="YouTube demonstration element"
                  >
                    <Youtube className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>

            {/* Static Location Preview Card */}
            <div className="rounded-[16px] bg-white border border-[#DDE5DF] p-5 shadow-[0_12px_30px_-14px_rgba(20,33,31,0.08)]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="font-display text-sm font-bold text-[#14211F]">
                  Illustrative Office Location — Coimbatore
                </p>
                <span className="rounded bg-[#EDF4EF] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#21443A]">
                  Static Diagram
                </span>
              </div>

              <svg
                viewBox="0 0 420 180"
                className="w-full h-auto rounded-[10px] border border-[#DDE5DF] bg-[#EDF4EF]"
                role="img"
                aria-label="Static illustrative map-style diagram showing Sample Mobility Centre in Coimbatore"
              >
                {/* Stylised street grid */}
                <path d="M0 45 H420 M0 115 H420 M110 0 V180 M280 0 V180" stroke="#DDE5DF" strokeWidth="6" />
                <path d="M20 160 C120 120 220 75 400 30" stroke="#21443A" strokeOpacity="0.3" strokeWidth="8" fill="none" />
                <path d="M20 160 C120 120 220 75 400 30" stroke="#FFC247" strokeWidth="2" strokeDasharray="8 8" fill="none" />

                {/* Mobility Hub Pin */}
                <circle cx="215" cy="88" r="24" fill="#FFC247" fillOpacity="0.28" />
                <circle cx="215" cy="88" r="10" fill="#14211F" />
                <circle cx="215" cy="88" r="4" fill="#FFC247" />
                <rect x="134" y="114" width="162" height="28" rx="6" fill="#14211F" />
                <text
                  x="215"
                  y="132"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Sample Mobility Centre
                </text>
              </svg>
            </div>
          </div>

          {/* Right Column — Cab Enquiry Form Preview (Non-Functional Read-Only/Disabled) */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <div className="rounded-[18px] bg-white border border-[#DDE5DF] p-6 sm:p-8 lg:p-10 shadow-[0_18px_46px_-16px_rgba(20,33,31,0.1)]">
              <div className="pb-5 mb-6 border-b border-[#DDE5DF] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#14211F]">
                    Cab Enquiry Form Preview
                  </h3>
                  <p className="mt-1 text-sm text-[#67766E]">
                    Visual demonstration layout — fields are non-submitting.
                  </p>
                </div>
                <span className="rounded-[6px] bg-[#FFF3D5] px-3 py-1 font-display text-xs font-bold text-[#14211F]">
                  Demo Only
                </span>
              </div>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                aria-label="Demonstration cab enquiry form preview"
              >
                <div>
                  <label htmlFor="enq-name" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Full Name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    readOnly
                    value=""
                    placeholder="Enter passenger name"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-mobile" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Mobile Number
                  </label>
                  <input
                    id="enq-mobile"
                    type="tel"
                    readOnly
                    value=""
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-email" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Email Address
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    readOnly
                    value=""
                    placeholder="name@example.com"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-journey-type" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Journey Type
                  </label>
                  <select
                    id="enq-journey-type"
                    disabled
                    defaultValue=""
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] cursor-not-allowed"
                  >
                    <option value="">Select journey type</option>
                    {ENQUIRY_JOURNEY_TYPES.map((jt) => (
                      <option key={jt} value={jt}>
                        {jt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-pickup" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Pickup Location
                  </label>
                  <input
                    id="enq-pickup"
                    type="text"
                    readOnly
                    value=""
                    placeholder="e.g., Coimbatore"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-drop" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Drop Location
                  </label>
                  <input
                    id="enq-drop"
                    type="text"
                    readOnly
                    value=""
                    placeholder="e.g., Bengaluru"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-date" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Preferred Pickup Date
                  </label>
                  <input
                    id="enq-date"
                    type="text"
                    readOnly
                    value=""
                    placeholder="Choose preferred date"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-time" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Preferred Pickup Time
                  </label>
                  <input
                    id="enq-time"
                    type="text"
                    readOnly
                    value=""
                    placeholder="Choose preferred time"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-passengers" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Number of Passengers
                  </label>
                  <input
                    id="enq-passengers"
                    type="text"
                    readOnly
                    value=""
                    placeholder="e.g., 4 Passengers"
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default"
                  />
                </div>

                <div>
                  <label htmlFor="enq-vehicle" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Preferred Vehicle Category
                  </label>
                  <select
                    id="enq-vehicle"
                    disabled
                    defaultValue=""
                    className="w-full h-[46px] px-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] cursor-not-allowed"
                  >
                    <option value="">Select vehicle category</option>
                    <option>Economy Hatchback</option>
                    <option>Comfort Sedan</option>
                    <option>Family MPV</option>
                    <option>Premium SUV / MPV</option>
                    <option>Luxury MPV</option>
                    <option>Tempo Traveller</option>
                    <option>Premium Urbania</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="enq-notes" className="block font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14211F] mb-2">
                    Additional Travel Requirements
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    readOnly
                    value=""
                    placeholder="Luggage details, multiple stops or special travel notes (preview only)"
                    className="w-full p-3.5 rounded-[9px] border border-[#DDE5DF] bg-[#F8F7F2] text-sm text-[#52615B] placeholder:text-[#67766E] cursor-default resize-none"
                  />
                </div>

                <div className="sm:col-span-2 space-y-4">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-[9px] bg-[#FFC247]/80 text-[#14211F] font-display font-bold text-sm cursor-not-allowed"
                  >
                    <span>Request Cab Enquiry (Demo Preview)</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <DemoNotice text="This is a demonstration enquiry form. Personal information is not collected, stored or submitted." />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
