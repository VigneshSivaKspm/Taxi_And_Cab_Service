import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  ArrowUp,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';
import { BRAND } from '../data/brand';
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  FOOTER_DESTINATIONS,
} from '../data/navigation';

export default function Footer() {
  return (
    <footer className="relative bg-[#101917] text-[#B9C8C0] overflow-hidden">
      {/* Subtle geographical road contour pattern at low opacity */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.045] pointer-events-none select-none"
        viewBox="0 0 1200 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M-60 420C180 340 310 170 590 220C870 270 980 90 1280 120"
          stroke="#A9C7B8"
          strokeWidth="2"
          strokeDasharray="10 12"
        />
        <path
          d="M-40 160C220 90 420 340 720 260C960 195 1080 340 1260 280"
          stroke="#FFC247"
          strokeWidth="1.5"
        />
        <circle cx="590" cy="220" r="6" fill="#FFC247" />
        <circle cx="940" cy="182" r="5" fill="#A9C7B8" />
      </svg>

      <div className="relative z-10 rovanta-container pt-14 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#31413A]">
          {/* Column 01 — Brand */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a href="#home" aria-label="LEO Cabs — Return to top">
              <BrandLogo variant="white" />
            </a>
            <p className="text-[14.5px] leading-relaxed text-[#B9C8C0] max-w-sm">
              LEO Cabs is a fictional transportation brand showcasing modern cab
              services, comfortable vehicle categories and thoughtfully presented travel
              experiences.
            </p>
            <p className="font-display text-sm font-semibold text-[#FFC247]">
              {BRAND.tagline}
            </p>

            <div
              className="flex items-center gap-2.5 pt-1"
              aria-label="Demonstration social icons"
            >
              <span
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#182622] border border-[#31413A] text-[#B9C8C0]"
                title="Instagram — Demonstration Icon"
                aria-label="Instagram demonstration icon"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#182622] border border-[#31413A] text-[#B9C8C0]"
                title="Facebook — Demonstration Icon"
                aria-label="Facebook demonstration icon"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#182622] border border-[#31413A] text-[#B9C8C0]"
                title="YouTube — Demonstration Icon"
                aria-label="YouTube demonstration icon"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Column 02 — Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#B9C8C0] hover:text-[#FFC247] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 — Cab Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white mb-4">
              Cab Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-[#B9C8C0] hover:text-[#FFC247] transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 04 — Popular Destinations */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white mb-4">
              Popular Destinations
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {FOOTER_DESTINATIONS.map((city) => (
                <li key={city}>
                  <a
                    href="#routes"
                    className="text-[#B9C8C0] hover:text-[#FFC247] transition-colors"
                  >
                    {city}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 05 — Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-[13.5px]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFC247] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFC247] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFC247] shrink-0" aria-hidden="true" />
                <span className="break-all">{BRAND.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FFC247] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.shortHours}</span>
              </li>
            </ul>

            <a
              href="#home"
              className="mt-5 inline-flex items-center gap-1.5 rounded-[7px] bg-[#182622] hover:bg-[#21443A] border border-[#31413A] px-3 py-2 text-xs font-display font-semibold text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#FFC247]" aria-hidden="true" />
              <span>Back to Top</span>
            </a>
          </div>
        </div>

        {/* Copyright Row & Legal Placeholders */}
        <div className="pt-6 pb-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#B9C8C0]">
          <p className="m-0 text-center sm:text-left">
            © 2026 LEO Cabs. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#9BB0A5]">
            <span>Privacy Policy — Demo</span>
            <span className="text-[#31413A]" aria-hidden="true">|</span>
            <span>Terms &amp; Conditions — Demo</span>
          </div>
        </div>

        {/* Mandatory Demonstration Notice */}
        <div className="rounded-[10px] bg-[#14211F] border border-[#31413A] px-4 py-3.5 text-[12.5px] leading-relaxed text-[#B9C8C0]">
          {BRAND.demoNotice}
        </div>
      </div>

      {/* Mandatory Permanent Bottommost Developer Attribution */}
      <DeveloperCredit />
    </footer>
  );
}
