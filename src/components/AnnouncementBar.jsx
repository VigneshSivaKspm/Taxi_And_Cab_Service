import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { BRAND } from '../data/brand';

export default function AnnouncementBar() {
  const { announcement } = BRAND;

  return (
    <div
      className="bg-[#101917] text-[#B9C8C0] border-b border-[#31413A]/70 text-xs"
      role="region"
      aria-label="Demonstration service notice and contact information"
    >
      <div className="rovanta-container py-2.5">
        {/* Mobile Layout */}
        <div className="flex md:hidden items-center justify-center gap-2 text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFC247] shrink-0" aria-hidden="true" />
          <span className="font-medium tracking-wide text-white/95">
            {announcement.mobileText}
          </span>
        </div>

        {/* Tablet & Desktop Layout */}
        <div className="hidden md:flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-white/95 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#FFC247] shrink-0" aria-hidden="true" />
              <span>{announcement.location}</span>
            </span>
            <span className="text-[#31413A]" aria-hidden="true">|</span>
            <span className="text-[#B9C8C0]">{announcement.scope}</span>
          </div>

          <div className="flex items-center gap-5">
            <span
              className="inline-flex items-center gap-1.5 text-white/90"
              title="Demonstration phone placeholder"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFC247] shrink-0" aria-hidden="true" />
              <span>{announcement.phone}</span>
            </span>

            <span
              className="inline-flex items-center gap-1.5 text-white/90"
              title="Demonstration email placeholder"
            >
              <Mail className="w-3.5 h-3.5 text-[#FFC247] shrink-0" aria-hidden="true" />
              <span>{announcement.email}</span>
            </span>

            <div
              className="hidden lg:flex items-center gap-2.5 pl-3 border-l border-[#31413A]"
              aria-label="Demonstration social media icons"
            >
              <span
                className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#1A2824] text-[#B9C8C0]"
                title="Instagram — Demonstration Icon"
                aria-label="Instagram demonstration icon"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span
                className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#1A2824] text-[#B9C8C0]"
                title="Facebook — Demonstration Icon"
                aria-label="Facebook demonstration icon"
              >
                <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
