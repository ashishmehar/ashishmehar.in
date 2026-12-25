import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURE_FLOWS } from '../data/portfolioData';
import { KineticEntry } from './MotionPrimitives';
import MiniatureGuide from './MiniatureGuide';
import guideArchitecture from '../assets/images/guide_architecture.webp';

const RATIONALE_MAP: Record<string, string> = {
  'cbt-pipeline':
    'Keeping answer keys strictly server-side protects mock-test integrity, while signed Cashfree/UPI webhooks eliminate manual payment verification and let ₹21 single tests stay profitable.',
  'intelligence-pipeline':
    'Fault-isolated source adapters guarantee that when one regional portal changes markup or times out, the remaining 67+ feeds continue polling, deduplicating, and publishing every 15 minutes.',
  'vision-pipeline':
    'Extracting embeddings once during photographer batch uploads keeps visitor selfie queries lightweight and fast even when hundreds of attendees hit the QR link simultaneously on outdoor 4G networks.',
};

export default function ArchitectureSection() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_FLOWS[0].id);
  const current = ARCHITECTURE_FLOWS.find((f) => f.id === activeId) ?? ARCHITECTURE_FLOWS[0];

  return (
    <section
      id="approach"
      className="relative py-20 md:py-28 border-t border-white/12 bg-transparent overflow-x-clip video-text-shadow"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-8 lg:gap-10">
          <KineticEntry direction="left" distance={54} className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              04 · ARCHITECT — SYSTEM DESIGN
            </p>
            <h2 className="mt-3 font-display font-semibold text-[1.9rem] sm:text-[2.6rem] leading-[1.1] tracking-[-0.025em] text-white text-balance">
              How I architect systems for{' '}
              <span className="text-emerald-gradient">real traffic.</span>
            </h2>
            <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] text-stone-100 max-w-xl leading-relaxed">
              Inspect the exact data pipelines powering my EdTech, automated newsroom, and computer
              vision platforms.
            </p>
          </KineticEntry>
          <MiniatureGuide
            src={guideArchitecture}
            alt="Ashish Mehar presenting System Design / Architecture Flow Diagram: Switch tabs below to trace every pipeline from raw input to live users."
            aspect="landscape"
            direction="right"
            className="mx-auto lg:mx-0"
          />
        </div>

        <KineticEntry direction="up" distance={34} delay={0.05}>
          <div
            role="tablist"
            aria-label="System architecture blueprints"
            className="mt-8 sm:mt-10 -mx-5 px-5 sm:mx-0 sm:px-0 flex flex-nowrap overflow-x-auto no-scrollbar gap-x-6 sm:gap-x-8 border-b border-white/15"
          >
            {ARCHITECTURE_FLOWS.map((flow) => {
              const isActive = flow.id === activeId;
              return (
                <button
                  key={flow.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveId(flow.id)}
                  className={`relative pb-3.5 pt-1 min-h-[44px] text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[12px] text-emerald-300 mr-2">{flow.index}.</span>
                  {flow.domain}
                  {isActive && (
                    <motion.span
                      layoutId="architecture-tab-underline"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] bg-gradient-to-r from-emerald-400 to-teal-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </KineticEntry>

        <KineticEntry direction="diag-left" distance={48} delay={0.08} className="mt-10 min-h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 46, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -34, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="space-y-8 gpu-box will-change-transform"
            >
              <div className="max-w-3xl">
                <h3 className="font-display font-semibold text-[1.5rem] sm:text-[1.8rem] tracking-tight text-white">
                  {current.title}
                </h3>
                <p className="mt-2 text-[15.5px] leading-[1.6] text-stone-100">{current.summary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-flow-col xl:auto-cols-fr border-y border-white/20 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                {current.stages.map((stage, idx) => (
                  <div
                    key={stage.label}
                    className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 relative group transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-emerald-300 tabular-nums">
                        Step 0{idx + 1}
                      </span>
                      {idx < current.stages.length - 1 && (
                        <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-emerald-300/65 group-hover:translate-x-0.5 transition-transform" />
                      )}
                    </div>
                    <p className="text-[15px] font-semibold text-white leading-snug">
                      {stage.label}
                    </p>
                    <p className="mt-1 text-[13.5px] text-stone-200 leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                <div className="md:col-span-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-300 mb-1.5">
                    Why I designed it this way
                  </p>
                  <p className="text-[14.5px] leading-[1.65] text-stone-100">
                    {RATIONALE_MAP[current.id]}
                  </p>
                </div>
                <div className="md:col-span-6 md:border-l md:border-white/15 md:pl-10">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300 mb-1.5">
                    Production Outcome
                  </p>
                  <p className="text-[14.5px] leading-[1.65] text-amber-200 font-medium">
                    {current.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </KineticEntry>
      </div>
    </section>
  );
}
