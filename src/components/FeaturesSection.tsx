import { ShieldCheck, TrendingUp, Zap } from 'lucide-react';
import { FEATURES, type FeatureItem } from '../data/nexusData';

function renderIcon(icon: FeatureItem['icon']) {
  const cls = 'w-5 h-5 text-[#22D3EE]';
  switch (icon) {
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="w-full py-20 sm:py-28 bg-[#0B101C] border-b border-[#1F2A3D]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] text-balance">
            Everything you need to ship
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A3B1C6]">
            Zero configuration, infinite possibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col justify-between rounded-xl border border-[#1F2A3D] bg-[#0F1623] p-7 sm:p-8 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#2D3B55] hover:bg-[#121B2B]"
            >
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#06B6D4]/12 border border-[#06B6D4]/25 mb-6">
                  {renderIcon(feature.icon)}
                </div>

                <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-[15px] text-[#A3B1C6] leading-[1.65]">
                  {feature.description}
                </p>
              </div>

              <p className="mt-6 pt-5 border-t border-[#1F2A3D] text-xs text-[#7C8CA3]">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
