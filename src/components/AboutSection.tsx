import { ABOUT_MEDIA, ABOUT_PRINCIPLES } from '../data/siteContent';
import { MediaFrame } from './MediaFrame';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-20 sm:py-28 bg-white border-b border-[#E2E6EA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Craft Photography */}
          <div className="lg:col-span-6 flex flex-col">
            <MediaFrame
              src={ABOUT_MEDIA.src}
              alt={ABOUT_MEDIA.alt}
              fallbackLabel="Studio Design Review"
              className="w-full aspect-[4/3] lg:aspect-auto lg:h-full rounded-xl border border-[#E2E6EA]"
            />
          </div>

          {/* Narrative & 3 Numbered Principles */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#1E40AF] mb-3">About the studio</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[#0F1419] text-balance">
                Senior designers and engineers working side by side—no handoff drift.
              </h2>
              <p className="mt-5 text-base sm:text-[17px] text-[#4A5560] leading-[1.65] max-w-[60ch]">
                Most agencies split strategy, design, and engineering into separate silos. We keep a
                compact, senior team on every project from the first discovery interview through
                deployment, so every nuance of your product arrives intact.
              </p>
            </div>

            <ol className="mt-10 divide-y divide-[#E2E6EA] border-t border-[#E2E6EA]">
              {ABOUT_PRINCIPLES.map((principle) => (
                <li key={principle.number} className="py-5 flex gap-4 sm:gap-5">
                  <span className="font-mono text-sm font-medium text-[#64707D] tabular-nums shrink-0 pt-0.5">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#0F1419]">
                      {principle.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-[#4A5560] leading-[1.6]">
                      {principle.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
