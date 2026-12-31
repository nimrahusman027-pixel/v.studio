export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  icon: 'zap' | 'shield' | 'trending';
}

export interface PricingTier {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  ctaLabel: string;
  highlighted?: boolean;
  limits: { label: string; value: string }[];
}

export interface PlatformStat {
  value: string;
  label: string;
  context: string;
}

export interface DemoStep {
  id: string;
  title: string;
  command: string;
  output: string[];
  summary: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

export const CODE_SNIPPET = `const nexus = require('@nexus/core');

// Deploying to production
nexus.deploy({
  env: 'production',
  optimize: true,
  edge: true
}).then(() => console.log('Live across 38 regions!'));`;

export const FEATURES: FeatureItem[] = [
  {
    id: 'lightning-fast',
    title: 'Lightning Fast',
    description:
      'Global edge network guarantees sub-100ms response times anywhere in the world.',
    detail: '38 edge PoPs · Automatic HTTP/3 & asset compression',
    icon: 'zap',
  },
  {
    id: 'secure-by-default',
    title: 'Secure by Default',
    description:
      'Automatic SSL, DDoS protection, and secure secrets management baked right in.',
    detail: 'Zero-downtime TLS · Role-scoped environment secrets',
    icon: 'shield',
  },
  {
    id: 'auto-scaling',
    title: 'Auto Scaling',
    description:
      'From 1 user to millions, our infrastructure automatically scales with your traffic.',
    detail: 'Instant cold-start mitigation · Elastic concurrency pools',
    icon: 'trending',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For solo builders and side projects',
    monthlyPrice: 0,
    annualPrice: 0,
    ctaLabel: 'Start Free',
    limits: [
      { label: 'Bandwidth', value: '100 GB / mo' },
      { label: 'Edge regions', value: '12 global PoPs' },
      { label: 'Build minutes', value: '1,000 / mo' },
      { label: 'Team seats', value: '1 developer' },
      { label: 'Custom SSL domains', value: 'Up to 3' },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For growing product teams shipping daily',
    monthlyPrice: 29,
    annualPrice: 24,
    ctaLabel: 'Start Free Trial',
    highlighted: true,
    limits: [
      { label: 'Bandwidth', value: '1 TB / mo' },
      { label: 'Edge regions', value: '38 global PoPs' },
      { label: 'Build minutes', value: '10,000 / mo' },
      { label: 'Team seats', value: 'Up to 10' },
      { label: 'Preview environments', value: 'Unlimited' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For scaling operations with strict SLAs',
    monthlyPrice: null,
    annualPrice: null,
    ctaLabel: 'Contact Sales',
    limits: [
      { label: 'Bandwidth', value: 'Custom SLA' },
      { label: 'Edge regions', value: 'Dedicated PoPs' },
      { label: 'Uptime guarantee', value: '99.99% SLA' },
      { label: 'Security & auth', value: 'SAML SSO & audit logs' },
      { label: 'Support channel', value: '24/7 engineering line' },
    ],
  },
];

export const PLATFORM_STATS: PlatformStat[] = [
  { value: '38', label: 'Edge locations', context: 'North America, EU, APAC' },
  { value: '42 ms', label: 'Median TTFB', context: 'Global p50 response time' },
  { value: '99.98%', label: 'Measured uptime', context: 'Rolling 12-month window' },
  { value: '14,000+', label: 'Active teams', context: 'Shipping production apps' },
];

export const DEMO_STEPS: DemoStep[] = [
  {
    id: 'init',
    title: '1. Configure project',
    command: 'npx @nexus/cli init --template web',
    output: [
      'Detected framework: Vite + React 19 (TypeScript)',
      'Created nexus-dashboard.config in project root',
      'Environment scopes ready: preview, production',
    ],
    summary: 'Zero boilerplate YAML. Nexus reads your repository and prepares build, routing, and edge headers automatically.',
  },
  {
    id: 'build',
    title: '2. Optimize bundle',
    command: 'nexus build --optimize --edge',
    output: [
      'Bundling client assets with Brotli pre-compression',
      'Generating edge middleware manifest (14.2 KB)',
      'Verified TLS policy and encrypted secret references',
    ],
    summary: 'Incremental caching rebuilds only changed modules so pull request previews finish in seconds.',
  },
  {
    id: 'deploy',
    title: '3. Ship globally',
    command: 'nexus deploy --env production',
    output: [
      'Propagating build artifact to 38 edge PoPs...',
      'Health checks passed across all active regions',
      'Live at https://app.nexustech.dev (42 ms median)',
    ],
    summary: 'Atomic rollouts let you shift traffic immediately or roll back to any prior build with one click.',
  },
];
