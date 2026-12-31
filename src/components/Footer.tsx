import { NAV_LINKS } from '../data/nexusData';
import { NexusLogo } from './NexusLogo';

export function Footer() {
  return (
    <footer className="w-full bg-[#070A12] border-t border-[#1F2A3D]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-display text-lg font-bold text-[#F8FAFC] hover:opacity-90 transition-opacity"
          >
            <NexusLogo size={24} />
            <span>NexusTech</span>
          </a>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#A3B1C6] hover:text-[#F8FAFC] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#get-started"
              className="text-sm text-[#A3B1C6] hover:text-[#F8FAFC] transition-colors"
            >
              Get Started
            </a>
          </nav>

          <p className="text-xs text-[#7C8CA3]">
            © 2026 NexusTech Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
