import { PLATFORM_STATS } from '../data/nexusData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-20 sm:py-28 bg-[#0B101C] border-b border-[#1F2A3D]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#22D3EE] mb-3">About NexusTech</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] leading-[1.15] text-balance">
              Infrastructure built for teams that would rather ship product.
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-5 text-base text-[#A3B1C6] leading-[1.7]">
            <p>
              We founded NexusTech after spending years managing fragile CI pipelines, manual TLS
              renewals, and multi-region failover scripts. Modern web software deserves a runtime
              that behaves simply on day one and stays predictable under millions of requests.
            </p>
            <p>
              Every push builds cleanly into an immutable edge artifact, routes through automated
              security checks, and rolls out worldwide with instant rollback protection—no DevOps
              bottlenecks required.
            </p>
          </div>
        </div>

        <dl className="mt-14 pt-12 border-t border-[#1F2A3D] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {PLATFORM_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="order-2 mt-2 text-sm font-medium text-[#E2E8F0]">{stat.label}</dt>
              <dd className="order-1 font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tabular-nums">
                {stat.value}
              </dd>
              <dd className="order-3 mt-1 text-xs text-[#7C8CA3]">{stat.context}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
