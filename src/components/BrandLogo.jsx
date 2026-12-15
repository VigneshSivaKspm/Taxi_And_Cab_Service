import React from 'react';

export function BrandSymbol({ className = 'w-10 h-10' }) {
  return (
    <img
      src="/logo.png"
      alt="LEO logo"
      width="1938"
      height="1938"
      className={`${className} object-contain`}
    />
  );
}

export default function BrandLogo({ variant = 'primary', className = '' }) {
  if (variant === 'symbol') {
    return <BrandSymbol className={className || 'w-10 h-10'} />;
  }

  const isWhite = variant === 'white';
  const isCompact = variant === 'compact';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <BrandSymbol
        className={isCompact ? 'w-10 h-10 shrink-0' : 'w-11 h-11 shrink-0'}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.03em] ${
            isCompact ? 'text-[18px]' : 'text-[20px] sm:text-[21px]'
          } ${isWhite ? 'text-white' : 'text-[#14211F]'}`}
        >
          LEO
        </span>
        <span
          className={`font-display font-semibold uppercase tracking-[0.34em] mt-[3px] ${
            isCompact ? 'text-[9.5px]' : 'text-[10px]'
          } ${isWhite ? 'text-[#FFC247]' : 'text-[#21443A]'}`}
        >
          CABS
        </span>
      </span>
    </span>
  );
}
