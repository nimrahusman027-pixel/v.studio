export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
  icon: 'compass' | 'layers' | 'code' | 'line-chart';
  span?: 'wide' | 'normal';
}

export interface CaseStudyItem {
  id: string;
  client: string;
  sector: string;
  year: string;
  headline: string;
  metric: string;
  metricContext: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const SITE_BRAND = 'Alder & Vale';

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_studio_preview_1798727583776.jpg',
  alt: 'Alder & Vale design studio interior with floor-to-ceiling windows, concrete walls, oak conference table, and designers working on product wireframes',
};

export const ABOUT_MEDIA = {
  src: '/src/assets/images/about_studio_craft_1798727584802.jpg',
  alt: 'Two product designers reviewing typographic layout grids, brushed aluminum samples, and neutral textile swatches at a sunlit drafting table',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_METRICS: MetricItem[] = [
  { value: '12 yrs', label: 'Operating continuously', detail: 'Founded in 2014' },
  { value: '68', label: 'Products shipped', detail: 'Web, SaaS & commerce' },
  { value: '94%', label: 'Client retention rate', detail: 'Multi-year partnerships' },
  { value: '+3.1×', label: 'Avg. lead conversion lift', detail: 'Within 6 months post-launch' },
];

export const ABOUT_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01.',
    title: 'Research before pixels',
    description:
      'Every engagement starts with customer interviews, funnel audits, and clear positioning so design decisions solve verified friction rather than taste debates.',
  },
  {
    number: '02.',
    title: 'Engineering-grade systems',
    description:
      'We deliver reusable Figma component libraries alongside clean, typed React and Tailwind code so your team ships faster long after handoff.',
  },
  {
    number: '03.',
    title: 'Measured launch outcomes',
    description:
      'We instrument key conversion paths before release and review real performance data at 30 and 90 days to tighten what matters most.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'product-design',
    number: '01.',
    title: 'Digital Product Design',
    description:
      'End-to-end UX architecture, interactive prototypes, and accessible interface systems tailored for B2B software and high-traffic consumer platforms.',
    deliverables: 'User research · Information architecture · Design systems',
    icon: 'layers',
    span: 'wide',
  },
  {
    id: 'brand-strategy',
    number: '02.',
    title: 'Brand Identity & Messaging',
    description:
      'Positioning frameworks, distinct typography systems, and visual guidelines that give growing companies immediate authority in crowded markets.',
    deliverables: 'Positioning · Visual identity · Editorial guidelines',
    icon: 'compass',
    span: 'normal',
  },
  {
    id: 'web-engineering',
    number: '03.',
    title: 'Web Engineering',
    description:
      'Fast, semantic, mobile-first marketing sites and web applications built with modern TypeScript, React, and strict accessibility standards.',
    deliverables: 'Frontend builds · CMS integration · Performance tuning',
    icon: 'code',
    span: 'normal',
  },
  {
    id: 'conversion-optimization',
    number: '04.',
    title: 'Conversion & Growth Audits',
    description:
      'Structured diagnostic sprints uncovering drop-off points in onboarding, pricing pages, and lead capture flows—followed by prioritized fixes ready for production.',
    deliverables: 'Funnel diagnostics · Copy refinement · A/B test plans',
    icon: 'line-chart',
    span: 'wide',
  },
];

export const CLIENT_LOGOS = [
  'Kestrel Health',
  'Northline Rail',
  'Marrow Press',
  'Veld Energy',
  'Harborline Financial',
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'harborline',
    client: 'Harborline Financial',
    sector: 'B2B Treasury Platform',
    year: '2026',
    headline: 'Rebuilt reporting workflows and marketing site ahead of Series B.',
    metric: '+142%',
    metricContext: 'Qualified inbound demos in 6 months',
    image: '/src/assets/images/work_case_fintech_1798727585541.jpg',
    imageAlt: 'Laptop displaying Harborline light-mode financial analytics dashboard with clean cobalt charts on pale limestone surface',
  },
  {
    id: 'veld-energy',
    client: 'Veld Energy',
    sector: 'Commercial Architecture & Solar',
    year: '2025',
    headline: 'Unified three regional divisions under one clear digital flagship.',
    metric: '-38%',
    metricContext: 'Shorter quote-request completion time',
    image: '/src/assets/images/work_case_architecture_1798727584787.jpg',
    imageAlt: 'Cantilevered concrete and glass studio pavilion beside a calm reflecting pool at dusk',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Our old site buried what made our platform different. Alder & Vale sharpened our narrative, simplified the demo flow, and doubled enterprise inquiries in two quarters.',
    author: 'Rachel Lindholm',
    role: 'VP of Marketing',
    company: 'Harborline Financial',
    outcome: '+142% qualified demos',
  },
  {
    id: 't2',
    quote:
      'They operate like senior partners rather than a vendor shop. Every design review stayed grounded in real customer behavior and our engineers merged their components directly.',
    author: 'David Okafor',
    role: 'Head of Product',
    company: 'Kestrel Health',
    outcome: '3× faster UI release cadence',
  },
  {
    id: 't3',
    quote:
      'Before the redesign, prospective clients bounced from our services page confused by three overlapping brands. Within eight weeks post-launch, quote requests became consistent and specific.',
    author: 'Nadia Benali',
    role: 'Managing Director',
    company: 'Veld Energy',
    outcome: '38% faster inquiry completion',
  },
];

export const SERVICE_OPTIONS = [
  'Digital Product Design',
  'Brand Identity & Messaging',
  'Web Engineering',
  'Conversion & Growth Audit',
];
