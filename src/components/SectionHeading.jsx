import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-3.5 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#FFC247] shrink-0" aria-hidden="true" />
          <span
            className={`font-display text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] ${
              dark ? 'text-[#A9C7B8]' : 'text-[#21443A]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`section-heading ${
          dark ? 'text-white' : 'text-[#14211F]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[15.5px] sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#B9C8C0]' : 'text-[#52615B]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
