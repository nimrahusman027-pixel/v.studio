import { useEffect, useState } from 'react';
import { ArrowRight, Terminal, X } from 'lucide-react';
import { DEMO_STEPS } from '../data/nexusData';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const currentStep = DEMO_STEPS[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#04060B]/80 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-2xl rounded-xl border border-[#2D3B55] bg-[#0F1623] shadow-[0_32px_80px_rgba(0,0,0,0.65)] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#1F2A3D] bg-[#0B101C]">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
            <h2 id="demo-modal-title" className="font-display text-lg font-semibold text-[#F8FAFC]">
              Nexus 2.0 Deployment Walkthrough
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#A3B1C6] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Interactive Step Switcher */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Walkthrough steps">
            {DEMO_STEPS.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                className={`h-9 px-3.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#6366F1] text-white'
                    : 'bg-[#0B101C] text-[#A3B1C6] border border-[#1F2A3D] hover:text-white'
                }`}
              >
                {step.title}
              </button>
            ))}
          </div>

          {/* Terminal Output */}
          <div className="rounded-lg border border-[#1F2A3D] bg-[#090D16] p-5 font-mono text-xs sm:text-[13px] leading-[1.8]">
            <p className="text-[#22D3EE]">$ {currentStep.command}</p>
            <div className="mt-3 space-y-1 text-[#CBD5E1] tabular-nums">
              {currentStep.output.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <p className="text-sm text-[#A3B1C6] leading-[1.65]">{currentStep.summary}</p>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#1F2A3D]">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % DEMO_STEPS.length)}
              className="text-sm font-medium text-[#22D3EE] hover:underline cursor-pointer"
            >
              Next step ({activeIndex + 1} / {DEMO_STEPS.length})
            </button>

            <a
              href="#get-started"
              onClick={onClose}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-[#6366F1] text-white text-sm font-medium hover:bg-[#4F46E5] transition-colors"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
