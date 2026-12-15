import React from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQItem({ faq, isOpen, onToggle }) {
  const buttonId = `${faq.id}-button`;
  const panelId = `${faq.id}-panel`;

  return (
    <div
      className={`rounded-[12px] border transition-colors duration-200 ${
        isOpen
          ? 'bg-white border-[#21443A]/45 shadow-[0_12px_30px_-14px_rgba(20,33,31,0.1)]'
          : 'bg-white border-[#DDE5DF] hover:border-[#A9C7B8]'
      }`}
    >
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left font-display font-semibold text-[16px] sm:text-[17.5px] text-[#14211F] rounded-[12px]"
        >
          <span>{faq.question}</span>
          <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-[8px] shrink-0 transition-colors duration-200 ${
              isOpen ? 'bg-[#FFC247] text-[#14211F]' : 'bg-[#EDF4EF] text-[#21443A]'
            }`}
            aria-hidden="true"
          >
            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`faq-answer-wrapper ${isOpen ? 'is-open' : ''}`}
      >
        <div className="faq-answer-inner">
          <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[15px] text-[#52615B] leading-relaxed border-t border-[#DDE5DF]/60">
            <p className="pt-3.5">{faq.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
