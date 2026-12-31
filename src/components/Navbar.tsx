import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/nexusData';
import { NexusLogo } from './NexusLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#090D16]/95 backdrop-blur-md border-[#1F2A3D]'
          : 'bg-[#090D16]/85 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark with exact SVG mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#F8FAFC] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          <NexusLogo size={28} />
          <span>NexusTech</span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#A3B1C6] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#06B6D4] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#get-started"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-md bg-[#6366F1] text-white text-sm font-medium hover:bg-[#4F46E5] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F8FAFC] hover:bg-[#141D2E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-[#1F2A3D] bg-[#0B101C] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#1F2A3D]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center h-12 text-base font-medium text-[#E2E8F0] hover:text-[#06B6D4] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#get-started"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex items-center justify-center w-full h-11 rounded-md bg-[#6366F1] text-white text-sm font-medium hover:bg-[#4F46E5] transition-colors"
          >
            Get Started
          </a>
        </nav>
      )}
    </header>
  );
}
