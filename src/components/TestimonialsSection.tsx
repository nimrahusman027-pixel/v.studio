import { CASE_STUDIES, CLIENT_LOGOS, TESTIMONIALS } from '../data/siteContent';
import { MediaFrame } from './MediaFrame';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full py-20 sm:py-28 bg-white border-b border-[#E2E6EA]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Quiet Client Logo Row */}
        <div className="pb-14 border-b border-[#E2E6EA]">
          <p className="text-xs font-medium text-[#64707D] mb-6">
            Trusted by product and marketing teams at
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-5 items-center">
            {CLIENT_LOGOS.map((client) => (
              <li
                key={client}
                className="font-display text-lg font-semibold tracking-tight text-[#4A5560] whitespace-nowrap"
              >
                {client}
              </li>
            ))}
          </ul>
        </div>

        {/* Selected Proof / Case Studies */}
        <div className="pt-16">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">Selected outcomes</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[#0F1419] text-balance">
              Evidence from launches we can stand behind.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="flex flex-col bg-[#F8F9FA] rounded-xl border border-[#E2E6EA] overflow-hidden"
              >
                <MediaFrame
                  src={study.image}
                  alt={study.imageAlt}
                  fallbackLabel={study.client}
                  className="w-full aspect-[4/3] border-b border-[#E2E6EA]"
                />
                <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#64707D]">
                      {study.client}
                      <span className="mx-2 text-[#9AA5B1]" aria-hidden="true">
                        ·
                      </span>
                      {study.sector}
                      <span className="mx-2 text-[#9AA5B1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="tabular-nums">{study.year}</span>
                    </p>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#0F1419] leading-[1.25]">
                      {study.headline}
                    </h3>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E2E6EA] flex items-baseline gap-3">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#1E40AF] tabular-nums">
                      {study.metric}
                    </span>
                    <span className="text-sm text-[#4A5560]">{study.metricContext}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 3 Attributable Testimonials */}
        <div className="mt-16 pt-16 border-t border-[#E2E6EA]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between bg-[#F8F9FA] rounded-xl border border-[#E2E6EA] p-7"
              >
                <blockquote className="text-[15px] text-[#0F1419] leading-[1.65]">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-7 pt-5 border-t border-[#E2E6EA]">
                  <p className="font-display text-sm font-semibold text-[#0F1419]">{item.author}</p>
                  <p className="mt-0.5 text-xs text-[#4A5560]">
                    {item.role}, {item.company}
                  </p>
                  <p className="mt-2 font-mono text-xs font-medium text-[#1E40AF] tabular-nums">
                    {item.outcome}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
