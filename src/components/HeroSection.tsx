import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, HERO_METRICS } from '../data/siteContent';
import { MediaFrame } from './MediaFrame';

export function HeroSection() {
  return (
    <section
      id="top"
      className="w-full pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24 border-b border-[#E2E6EA]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Intro split: Headline + Proposition + Actions | Compact Metadata */}
        <div className="max-w-4xl">
          <p className="text-sm font-medium text-[#4A5560] mb-5">
            Portland &amp; Chicago
            <span className="mx-2 text-[#9AA5B1]" aria-hidden="true">
              ·
            </span>
            Product Design &amp; Engineering Studio
          </p>

          <h1
            className="font-display font-bold text-[#0F1419] tracking-[-0.03em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4rem)' }}
          >
            Digital products and websites built to earn trust and convert.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#4A5560] leading-[1.6] max-w-2xl">
            We partner with B2B software and service leaders to replace cluttered interfaces with
            clear positioning, resilient design systems, and fast production code.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#1E40AF] text-white text-[15px] font-medium hover:bg-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Book a Discovery Call
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-1.5 h-12 text-[15px] font-medium text-[#0F1419] hover:text-[#1E40AF] border-b border-[#0F1419]/30 hover:border-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore Services
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* High-resolution 16:9 Studio Preview */}
        <div className="mt-12 sm:mt-14 lg:mt-16">
          <MediaFrame
            src={HERO_MEDIA.src}
            alt={HERO_MEDIA.alt}
            loading="eager"
            fallbackLabel="Alder & Vale Studio Workspace"
            className="w-full aspect-[16/9] rounded-xl border border-[#E2E6EA]"
          />
        </div>

        {/* Full-width 4-column proof strip below visual */}
        <dl className="mt-12 pt-10 border-t border-[#E2E6EA] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <dt className="order-2 mt-2 text-sm font-medium text-[#0F1419]">{metric.label}</dt>
              <dd className="order-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1419] tabular-nums">
                {metric.value}
              </dd>
              <dd className="order-3 mt-1 text-xs text-[#64707D]">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
