import React from 'react';
import { Info } from 'lucide-react';

export default function DemoNotice({ text, dark = false, className = '' }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-[10px] px-4 py-3 text-[13px] leading-relaxed border ${
        dark
          ? 'bg-[#172521] border-[#31413A] text-[#B9C8C0]'
          : 'bg-[#FFF3D5]/70 border-[#FFC247]/45 text-[#14211F]'
      } ${className}`}
      role="note"
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 ${dark ? 'text-[#FFC247]' : 'text-[#21443A]'}`}
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
