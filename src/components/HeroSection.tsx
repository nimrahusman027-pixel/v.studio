import { useState } from 'react';
import { ArrowRight, Check, Copy, Play, RotateCw } from 'lucide-react';
import { CODE_SNIPPET } from '../data/nexusData';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

type DeployState = 'idle' | 'running' | 'live';

export function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [deployState, setDeployState] = useState<DeployState>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleRunDeploy = () => {
    setDeployState('running');
    window.setTimeout(() => {
      setDeployState('live');
    }, 650);
  };

  return (
    <section
      id="top"
      className="relative w-full pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 overflow-hidden border-b border-[#1F2A3D]"
    >
      {/* Subtle architectural indigo/cyan ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-180px] right-[-120px] w-[560px] h-[560px] rounded-full bg-[#6366F1]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-220px] left-[-160px] w-[460px] h-[460px] rounded-full bg-[#06B6D4]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#22D3EE] mb-5">
              Introducing Nexus 2.0
              <span className="mx-2 text-[#475569]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#A3B1C6]">Global edge runtime</span>
            </p>

            <h1
              className="font-display font-bold text-[#F8FAFC] leading-[1.06] tracking-[-0.03em] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.1rem)' }}
            >
              Build Fast.
              <br />
              <span className="bg-gradient-to-r from-[#818CF8] to-[#22D3EE] bg-clip-text text-transparent">
                Launch Everywhere.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#A3B1C6] leading-[1.65] max-w-[50ch]">
              The modern platform to deploy web applications, manage workflows, and scale globally
              without complex infrastructure.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#get-started"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#6366F1] text-white text-[15px] font-medium hover:bg-[#4F46E5] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md border border-[#2D3B55] bg-[#0F1623]/70 text-[#F1F5F9] text-[15px] font-medium hover:border-[#475569] hover:bg-[#141D2E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right Interactive Code Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#1F2A3D] bg-[#0F1623] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {/* Window Header */}
              <div className="flex items-center justify-between gap-4 px-4 h-12 border-b border-[#1F2A3D] bg-[#0B101C]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85 shrink-0" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/85 shrink-0" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85 shrink-0" aria-hidden="true" />
                  <span className="ml-2 font-mono text-xs text-[#94A3B8] truncate">
                    nexus-dashboard.config
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded text-xs font-medium text-[#CBD5E1] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
                    aria-label="Copy configuration code"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRunDeploy}
                    disabled={deployState === 'running'}
                    className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded text-xs font-medium bg-[#6366F1]/18 text-[#A5B4FC] border border-[#6366F1]/35 hover:bg-[#6366F1]/30 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {deployState === 'running' ? (
                      <>
                        <RotateCw className="w-3 h-3 animate-spin" aria-hidden="true" />
                        <span>Deploying</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" aria-hidden="true" />
                        <span>Run</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Code Body */}
              <div className="p-5 sm:p-7 overflow-x-auto">
                <pre className="font-mono text-[13px] sm:text-sm leading-[1.85] text-[#E2E8F0]">
                  <code>
                    <span className="text-[#A78BFA]">const</span> nexus ={' '}
                    <span className="text-[#38BDF8]">require</span>(
                    <span className="text-[#6EE7B7]">&apos;@nexus/core&apos;</span>);
                    {'\n\n'}
                    <span className="text-[#64748B] italic">{'// Deploying to production'}</span>
                    {'\n'}
                    nexus.<span className="text-[#38BDF8]">deploy</span>({'{'}
                    {'\n'}
                    {'  '}env: <span className="text-[#6EE7B7]">&apos;production&apos;</span>,{'\n'}
                    {'  '}optimize: <span className="text-[#FCD34D]">true</span>,{'\n'}
                    {'  '}edge: <span className="text-[#FCD34D]">true</span>
                    {'\n'}
                    {'}'}).<span className="text-[#38BDF8]">then</span>(() =&gt;{' '}
                    <span className="text-[#38BDF8]">console</span>.
                    <span className="text-[#38BDF8]">log</span>(
                    <span className="text-[#6EE7B7]">&apos;Live across 38 regions!&apos;</span>));
                  </code>
                </pre>
              </div>

              {/* Interactive Run Output Drawer */}
              {deployState !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="px-5 sm:px-7 py-4 border-t border-[#1F2A3D] bg-[#0B101C] font-mono text-xs leading-[1.7] text-[#94A3B8]"
                >
                  {deployState === 'running' ? (
                    <p className="text-[#22D3EE]">
                      $ nexus deploy --env production — bundling edge assets...
                    </p>
                  ) : (
                    <div className="space-y-0.5 tabular-nums">
                      <p className="text-[#CBD5E1]">$ nexus deploy --env production</p>
                      <p>Bundled and compressed in 1.4s · 38 edge PoPs synced</p>
                      <p className="text-[#34D399]">
                        Deployment complete — Live at https://app.nexustech.dev
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
