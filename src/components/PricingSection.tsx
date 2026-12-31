import { useState } from 'react';
import { PRICING_TIERS } from '../data/nexusData';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  return (
    <section
      id="pricing"
      className="w-full py-20 sm:py-28 bg-[#090D16] border-b border-[#1F2A3D]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] text-balance">
              Simple, predictable pricing
            </h2>
            <p className="mt-3 text-base text-[#A3B1C6]">
              Start free with zero credit card required. Scale seamlessly as traffic grows.
            </p>
          </div>

          {/* Segmented billing toggle */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center p-1 rounded-lg bg-[#0F1623] border border-[#1F2A3D] self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              aria-pressed={billing === 'monthly'}
              className={`h-9 px-4 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                billing === 'monthly'
                  ? 'bg-[#6366F1] text-white'
                  : 'text-[#A3B1C6] hover:text-[#F8FAFC]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              aria-pressed={billing === 'annual'}
              className={`h-9 px-4 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                billing === 'annual'
                  ? 'bg-[#6366F1] text-white'
                  : 'text-[#A3B1C6] hover:text-[#F8FAFC]'
              }`}
            >
              Annual · Save 17%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border p-7 sm:p-8 transition-colors ${
                  tier.highlighted
                    ? 'bg-[#11192B] border-[#6366F1]/70'
                    : 'bg-[#0F1623] border-[#1F2A3D] hover:border-[#2D3B55]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                      {tier.name}
                    </h3>
                    {tier.highlighted && (
                      <span className="text-xs font-medium text-[#22D3EE]">Recommended</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#A3B1C6]">{tier.audience}</p>

                  <div className="mt-7 pb-6 border-b border-[#1F2A3D]">
                    {price === null ? (
                      <p className="font-display text-3xl font-bold text-[#F8FAFC]">Custom</p>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-4xl font-bold text-[#F8FAFC] tabular-nums">
                          ${price}
                        </span>
                        <span className="text-sm text-[#7C8CA3]">
                          / month{billing === 'annual' && price > 0 ? ', billed annually' : ''}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Concrete limits matrix */}
                  <dl className="mt-6 space-y-3.5 text-sm">
                    {tier.limits.map((limit) => (
                      <div key={limit.label} className="flex items-center justify-between gap-4">
                        <dt className="text-[#A3B1C6]">{limit.label}</dt>
                        <dd className="font-mono text-xs sm:text-[13px] text-[#F1F5F9] tabular-nums text-right">
                          {limit.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <a
                  href="#get-started"
                  onClick={() => onSelectPlan(tier.name)}
                  className={`mt-8 inline-flex items-center justify-center h-11 px-5 rounded-md text-sm font-medium transition-colors duration-150 ${
                    tier.highlighted
                      ? 'bg-[#6366F1] text-white hover:bg-[#4F46E5]'
                      : 'border border-[#2D3B55] text-[#F1F5F9] hover:bg-[#162033] hover:border-[#475569]'
                  }`}
                >
                  {tier.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
