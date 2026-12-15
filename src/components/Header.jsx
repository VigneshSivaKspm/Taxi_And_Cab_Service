import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MobileMenu from './MobileMenu';
import { NAV_LINKS } from '../data/navigation';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const menuTriggerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#DDE5DF] transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_8px_28px_-8px_rgba(20,33,31,0.1)]' : ''
        }`}
      >
        <div className="rovanta-container h-[72px] lg:h-[82px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#FFC247]"
            aria-label="LEO Cabs — Back to Home"
          >
            <BrandLogo variant="primary" className="hidden sm:inline-flex" />
            <BrandLogo variant="compact" className="inline-flex sm:hidden" />
          </a>

          {/* Desktop Center Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`nav-link-underline text-[14.5px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#14211F] font-semibold is-active'
                      : 'text-[#52615B] hover:text-[#14211F]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href="#booking-preview"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] lg:min-h-[46px] px-5 rounded-[9px] bg-[#FFC247] hover:bg-[#f5b432] text-[#14211F] font-display font-semibold text-sm transition-all duration-200 group"
            >
              <span>Book a Cab</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[9px] border border-[#DDE5DF] text-[#14211F] hover:bg-[#F8F7F2] transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        triggerRef={menuTriggerRef}
      />
    </>
  );
}
