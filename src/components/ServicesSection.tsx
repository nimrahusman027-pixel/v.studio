import { ArrowUpRight, Code2, Compass, Layers, LineChart } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  const cls = 'w-5 h-5 text-[#1E40AF]';
  switch (icon) {
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'line-chart':
      return <LineChart className={cls} aria-hidden="true" />;
  }
}

function mapServiceToOption(title: string): string {
  if (title === 'Conversion & Growth Audits') {
    return 'Conversion & Growth Audit';
  }
  return title;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="w-full py-20 sm:py-28 bg-[#F8F9FA] border-b border-[#E2E6EA]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[#0F1419] text-balance">
              Focused capabilities built around shipped business outcomes.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#4A5560] max-w-sm leading-[1.6]">
            Engage us for a single targeted sprint or a full product-and-web relaunch.
          </p>
        </div>

        {/* Asymmetric 4-card bento grid (2 wide + 2 standard across 3 columns on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`group flex flex-col justify-between bg-white rounded-xl border border-[#E2E6EA] p-7 sm:p-8 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#C5CDD5] hover:shadow-[0_8px_24px_rgba(15,20,25,0.06)] ${
                service.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#EFF3FF]">
                    {renderServiceIcon(service.icon)}
                  </div>
                  <span className="font-mono text-xs font-medium text-[#64707D] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[#0F1419]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[15px] text-[#4A5560] leading-[1.65] max-w-[60ch]">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F1F3F5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#64707D]">{service.deliverables}</p>
                <a
                  href="#contact"
                  onClick={() => onSelectService(mapServiceToOption(service.title))}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#0F1419] group-hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                >
                  Discuss scope
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
