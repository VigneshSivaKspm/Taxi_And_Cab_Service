import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  return (
    <section id="gallery" className="rovanta-section bg-[#F8F7F2] border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Every Journey Tells a Story"
            title="A Closer Look at the Experience."
            description="An automotive and travel photography showcase presenting clean vehicles, spacious interiors, airport environments and scenic regional corridors."
          />
          <p className="text-xs text-[#67766E] max-w-xs">
            All photographs are illustrative stock or public-domain imagery for design
            demonstration and do not represent vehicles owned by LEO Cabs.
          </p>
        </div>

        {/* Masonry-Inspired Automotive & Travel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`group relative rounded-[16px] overflow-hidden border border-[#DDE5DF] bg-[#14211F] ${item.span}`}
              data-aos="zoom-in"
              data-aos-delay={Math.min((idx % 4) * 60, 180)}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover automotive-image-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101917]/80 via-transparent to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                <p className="font-display text-sm sm:text-base font-bold">
                  {item.title}
                </p>
                <p className="text-xs text-[#D2DDD7] mt-0.5">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
