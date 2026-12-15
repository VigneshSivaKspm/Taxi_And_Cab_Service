import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/navigation';

export default function MobileMenu({ isOpen, onClose, triggerRef }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        triggerRef?.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      triggerRef?.current?.focus();
    }, 50);
  };

  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav-drawer"
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#101917]/60 backdrop-blur-[2px] transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-sm bg-white h-full flex flex-col justify-between shadow-2xl border-l border-[#DDE5DF] overflow-y-auto">
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#DDE5DF]">
            <a href="#home" onClick={onClose} aria-label="LEO Cabs Home">
              <BrandLogo variant="compact" />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[9px] border border-[#DDE5DF] text-[#14211F] hover:bg-[#F8F7F2] transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="px-5 py-6" aria-label="Mobile navigation links">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between min-h-[48px] px-3 rounded-lg text-[16px] font-medium text-[#14211F] hover:bg-[#EDF4EF] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFC247]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="p-5 border-t border-[#DDE5DF] bg-[#F8F7F2] space-y-3">
          <a
            href="#booking-preview"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[9px] bg-[#FFC247] hover:bg-[#f5b432] text-[#14211F] font-display font-semibold text-[15px] transition-colors"
          >
            <span>Book a Cab</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="text-xs text-[#67766E] text-center">
            Demonstration website preview — no live bookings processed.
          </p>
        </div>
      </div>
    </div>
  );
}
