import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQItem from '../components/FAQItem';
import { FAQS } from '../data/faqs';

export default function FAQ() {
  // Keep the first question expanded by default
  const [openId, setOpenId] = useState(FAQS[0]?.id || null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="rovanta-section bg-white border-b border-[#DDE5DF]">
      <div className="rovanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28" data-aos="fade-up">
            <SectionHeading
              eyebrow="Before You Start Your Journey"
              title="Your Questions. Clearly Answered."
              description="Common questions about one-way concepts, fare structures, luggage suitability and the demonstration nature of this website."
            />
          </div>

          <div className="lg:col-span-8 space-y-3.5" data-aos="fade-up" data-aos-delay="80">
            {FAQS.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => handleToggle(faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
