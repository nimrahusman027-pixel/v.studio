import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, SITE_BRAND } from '../data/siteContent';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#contact', icon: Linkedin },
  { label: 'GitHub', href: '#contact', icon: Github },
  { label: 'Website', href: '#top', icon: Globe },
  { label: 'Email', href: 'mailto:hello@alderandvale.example', icon: Mail },
];

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#E2E6EA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#F1F3F5]">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-[#0F1419] hover:text-[#1E40AF] transition-colors"
            >
              {SITE_BRAND}
            </a>
            <p className="mt-2 text-sm text-[#64707D]">
              Digital product design, brand systems, and web engineering.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#4A5560] hover:text-[#0F1419] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="text-xs text-[#64707D]">
            © 2026 {SITE_BRAND} Studio. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#4A5560] hover:text-[#0F1419] hover:bg-[#F1F3F5] transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
