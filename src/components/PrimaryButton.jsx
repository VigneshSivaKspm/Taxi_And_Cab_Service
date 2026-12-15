import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function PrimaryButton({
  href = '#booking-preview',
  children,
  icon: Icon = ArrowUpRight,
  className = '',
  ...props
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[9px] bg-[#FFC247] hover:bg-[#f5b432] text-[#14211F] font-display font-semibold text-[15px] transition-all duration-200 group ${className}`}
      {...props}
    >
      <span>{children}</span>
      {Icon && (
        <Icon
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
