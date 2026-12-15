import React from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured);
  const supporting = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <section id="testimonials" className="rovanta-section bg-[#F8F7F2] border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Journeys Through Passenger Eyes"
            title="The Experience Customers Value."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Testimonial */}
          {featured && (
            <article
              className="lg:col-span-5 rounded-[18px] bg-[#14211F] text-white p-7 sm:p-9 flex flex-col justify-between shadow-[0_18px_46px_-16px_rgba(20,33,31,0.22)]"
              data-aos="fade-up"
            >
              <div>
                <div className="w-11 h-11 rounded-[10px] bg-[#21443A] text-[#FFC247] flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>
                <blockquote className="font-display text-xl sm:text-2xl font-semibold leading-relaxed text-white">
                  “{featured.quote}”
                </blockquote>
              </div>

              <div className="mt-8 pt-6 border-t border-[#31413A] flex items-center gap-3.5">
                <div
                  className="w-11 h-11 rounded-full bg-[#FFC247] text-[#14211F] font-display font-extrabold text-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {featured.initials}
                </div>
                <div>
                  <p className="font-display font-bold text-white text-sm">
                    — {featured.author}
                  </p>
                  <p className="text-xs text-[#A9C7B8]">{featured.journeyType}</p>
                </div>
              </div>
            </article>
          )}

          {/* Supporting Compact Testimonials */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-5">
            {supporting.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-[14px] bg-white border border-[#DDE5DF] p-6 flex flex-col justify-between shadow-[0_10px_28px_-14px_rgba(20,33,31,0.08)]"
                data-aos="fade-up"
                data-aos-delay={(idx + 1) * 80}
              >
                <div className="flex items-start gap-4">
                  <Quote
                    className="w-5 h-5 text-[#FFC247] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <blockquote className="text-[15px] sm:text-[16px] text-[#14211F] leading-relaxed font-medium">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DDE5DF] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full bg-[#EDF4EF] border border-[#DDE5DF] text-[#21443A] font-display font-bold text-xs flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-display font-bold text-sm text-[#14211F]">
                        — {item.author}
                      </p>
                      <p className="text-xs text-[#67766E]">{item.journeyType}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mandatory Disclosure */}
        <div className="mt-8">
          <DemoNotice text="Fictional sample testimonials — created exclusively for website design demonstration." />
        </div>
      </div>
    </section>
  );
}
