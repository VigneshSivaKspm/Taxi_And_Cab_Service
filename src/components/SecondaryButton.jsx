import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function SecondaryButton({
  href = '#fleet',
  children,
  dark = false,
  icon: Icon = ArrowRight,
  className = '',
  ...props
}) {
  const themeClasses = dark
    ? 'bg-white/10 hover:bg-white/20 text-white border border-white/30'
    : 'bg-white hover:bg-[#EDF4EF] text-[#21443A] border border-[#21443A]/35';

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[9px] font-display font-semibold text-[15px] transition-all duration-200 group ${themeClasses} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {Icon && (
        <Icon
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
