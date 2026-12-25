import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MASTERY_PILLARS } from '../data/portfolioData';
import { KineticEntry, ScrollDriftBand } from './MotionPrimitives';
import MiniatureGuide from './MiniatureGuide';
import guideMastery from '../assets/images/guide_mastery.webp';

interface TrackData {
  id: string;
  tabLabel: string;
  headline: string;
  problem: string;
  solution: string;
  deliverables: string[];
  proofTitle: string;
  proofSummary: string;
  proofMetric: string;
  proofHref: string;
  caseStudySlug?: string;
  timeline: string;
  contactTopic: string;
}

const CLIENT_TRACKS: TrackData[] = [
  {
    id: 'founders',
    tabLabel: 'Startups & Founders',
    headline: 'Ship autonomous AI pipelines and MVPs without hiring a whole team.',
    problem:
      'Early teams waste months coordinating freelancers or maintaining fragile scripts when they need a production system—scraping, deduplication, AI workflows, or a customer-ready web app—running reliably.',
    solution:
      'You work directly with the engineer who designs the database, writes the AI pipeline, and ships the interface. Clean React 19 + TypeScript + Supabase ownership from prototype to launch day.',
    deliverables: [
      'Automated multi-source ingestion, scraping & AI deduplication',
      'Multimodal voice/vision workflows and autonomous AI agents',
      'Full-stack React 19, TypeScript & Supabase product builds',
      'Search-first technical SEO, OpenGraph & structured entity setup',
    ],
    proofTitle: 'Local News Bilaspur AI',
    proofSummary:
      'Autonomous hyperlocal engine polling 68+ regional sources every 15 minutes with AI synthesis.',
    proofMetric: '68+ sources · 15-min refresh cycle',
    proofHref: 'https://localnews.developerbilaspur.in',
    caseStudySlug: 'local-news-ai',
    timeline: 'Typical delivery: 2–6 weeks',
    contactTopic: 'AI Automation / Startup MVP',
  },
  {
    id: 'edtech',
    tabLabel: 'EdTech & Coaching',
    headline: 'Own your mock-test engine and keep 100% of your revenue.',
    problem:
      'Third-party coaching apps charge steep commissions, force clunky English-only interfaces on Hindi-medium students, and fail to mirror authentic exam mechanics like +3/−1 negative marking.',
    solution:
      'I build custom, browser-first NTA-grade CBT platforms with instant English/हिन्दी switching, server-verified scoring that protects your answer keys, and direct Cashfree/UPI unlocks.',
    deliverables: [
      'Authentic NTA exam UI, question palette & persistent timers',
      'Instant bilingual EN/HI toggle with zero layout shift',
      'Direct UPI micro-transactions (₹21 single tests to full passes)',
      'Student streaks, analytics & zero commission lock-in',
    ],
    proofTitle: 'The Physical Education',
    proofSummary:
      'Live revenue-generating CBT platform serving physical education aspirants nationwide.',
    proofMetric: '26+ mocks · 1,333+ bilingual MCQs',
    proofHref: 'https://thephysicaleducation.in',
    caseStudySlug: 'the-physical-education-cbt',
    timeline: 'Typical delivery: 3–5 weeks',
    contactTopic: 'Custom EdTech CBT Platform',
  },
  {
    id: 'events',
    tabLabel: 'Automation & Event Tech',
    headline: 'Replace manual photo sorting and scattered operational portals.',
    problem:
      'At major public fairs, campuses, and conferences, thousands of event photos get trapped in Drive folders while visitors search endlessly on patchy mobile networks—and nobody downloads a native app.',
    solution:
      'I ship zero-install QR web systems featuring browser-native AI Face Recognition so attendees snap one selfie and retrieve every photo they appear in, alongside live directories and schedules.',
    deliverables: [
      'Browser-based selfie capture & AI similarity search',
      'Multi-face indexing so group & crowd photos surface reliably',
      'Live event schedule, exhibitor directory & exhibition gallery',
      'Fast mobile delivery tuned for 4G outdoor venues',
    ],
    proofTitle: 'Swadeshi Mela Raipur 2026',
    proofSummary:
      'Deployed live at Science College Ground, Raipur across 350+ stalls with zero app installs.',
    proofMetric: '350+ stalls · Zero app installs',
    proofHref: 'https://swadeshimelaraipur.developerbilaspur.in',
    caseStudySlug: 'swadeshi-mela-face-ai',
    timeline: 'Typical delivery: 2–4 weeks',
    contactTopic: 'Event Face AI & Portal',
  },
];

interface ClientFitSectionProps {
  onOpenContact: (presetTopic?: string) => void;
  onOpenCaseStudy: (slug: string) => void;
}

export default function ClientFitSection({ onOpenContact, onOpenCaseStudy }: ClientFitSectionProps) {
  const [activeId, setActiveId] = useState<string>(CLIENT_TRACKS[0].id);
  const current = CLIENT_TRACKS.find((t) => t.id === activeId) ?? CLIENT_TRACKS[0];

  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 border-t border-white/12 bg-transparent overflow-x-clip video-text-shadow"
    >
      <ScrollDriftBand
        text="MASTERY · SYSTEMS · AI AGENTS · FULL-STACK ·"
        direction="left"
        className="mb-8 md:mb-12"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        {/* Open section header embedded on the video with Ashish Mastery Skills guide cutout */}
        <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-8 lg:gap-10 mb-12">
          <KineticEntry direction="left" distance={56} className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              02 · MASTERY — WHAT I KNOW
            </p>
            <h2 className="mt-3 font-display font-semibold text-[1.9rem] sm:text-[2.6rem] leading-[1.1] tracking-[-0.025em] text-white text-balance">
              Full-stack engineering paired with{' '}
              <span className="text-emerald-gradient">practical AI execution.</span>
            </h2>
            <p className="mt-3.5 text-[15px] sm:text-[16.5px] leading-[1.65] text-stone-100">
              No fake skill percentage bars. Every capability below is backed by live production
              systems I designed, coded, deployed, and maintain.
            </p>
          </KineticEntry>

          <MiniatureGuide
            src={guideMastery}
            alt="Ashish Mehar presenting Mastery / Skills Quick Guide: Every capability here ships inside a real live product — zero filler bars."
            aspect="landscape"
            direction="right"
            className="mx-auto lg:mx-0"
          />
        </div>

        {/* Open hairline 2×2 grid directly on the video — no heavy opaque boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mb-20">
          {MASTERY_PILLARS.map((pillar, idx) => (
            <KineticEntry
              key={pillar.id}
              direction={pillar.direction}
              delay={idx * 0.05}
              distance={58}
              className="h-full border-t border-emerald-400/30 pt-6"
            >
              <div className="h-full flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11.5px] font-semibold text-emerald-300 tracking-[0.12em]">
                      PILLAR {pillar.index}
                    </span>
                    <a
                      href={pillar.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-amber-300 hover:text-amber-200 transition-colors"
                    >
                      <span>{pillar.proofLabel}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>

                  <h3 className="font-display font-semibold text-[1.4rem] sm:text-[1.6rem] leading-[1.18] tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>

                  <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-stone-200">
                    {pillar.summary}
                  </p>
                </div>

                <p className="font-mono text-[12px] text-emerald-200/90 leading-relaxed pt-1">
                  {pillar.skills.join(' · ')}
                </p>
              </div>
            </KineticEntry>
          ))}
        </div>

        {/* Part B: What I Can Build For You */}
        <div className="pt-14 border-t border-white/15">
          <KineticEntry direction="right" distance={54} className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              WHAT I CAN BUILD FOR YOU
            </p>
            <h3 className="mt-2.5 font-display font-semibold text-[1.7rem] sm:text-[2.2rem] leading-[1.14] tracking-[-0.025em] text-white text-balance">
              Pick the problem you&apos;re trying to{' '}
              <span className="text-emerald-gradient">solve right now.</span>
            </h3>
          </KineticEntry>

          <KineticEntry direction="up" distance={32} delay={0.05}>
            <div
              role="tablist"
              aria-label="Client problem tracks"
              className="mt-7 sm:mt-8 -mx-5 px-5 sm:mx-0 sm:px-0 flex flex-nowrap overflow-x-auto no-scrollbar gap-x-6 sm:gap-x-8 border-b border-white/15"
            >
              {CLIENT_TRACKS.map((track) => {
                const isActive = track.id === activeId;
                return (
                  <button
                    key={track.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(track.id)}
                    className={`relative pb-3.5 pt-1 min-h-[44px] text-[14px] sm:text-[14.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-white' : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    {track.tabLabel}
                    {isActive && (
                      <motion.span
                        layoutId="client-fit-underline"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] bg-gradient-to-r from-emerald-400 to-teal-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </KineticEntry>

          <div className="mt-9 min-h-[300px]">
            <AnimatePresence mode="wait">
              <div
                key={current.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left content embedded directly on the video */}
                <motion.div
                  initial={{ opacity: 0, x: -50, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -28, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className="lg:col-span-7 space-y-6 gpu-box will-change-transform"
                >
                  <h4 className="font-display font-semibold text-[1.45rem] sm:text-[1.8rem] leading-[1.2] tracking-[-0.02em] text-white text-balance">
                    {current.headline}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-300 mb-2">
                        What&apos;s costing you time
                      </p>
                      <p className="text-[14.5px] leading-[1.65] text-stone-200">
                        {current.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300 mb-2">
                        What I build instead
                      </p>
                      <p className="text-[14.5px] leading-[1.65] text-white">{current.solution}</p>
                    </div>
                  </div>

                  <ul className="pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[14px] text-stone-100">
                    {current.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-snug">
                        <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Right proof column embedded with clean emerald left accent line */}
                <motion.div
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 28, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.05 }}
                  className="lg:col-span-5 lg:border-l lg:border-emerald-400/35 lg:pl-8 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/15 space-y-6 gpu-box will-change-transform"
                >
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300 mb-3">
                      Shipped Proof
                    </p>
                    <p className="font-display font-semibold text-[1.5rem] text-white tracking-tight">
                      {current.proofTitle}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-stone-200">
                      {current.proofSummary}
                    </p>
                    <p className="mt-3.5 font-mono text-[12.5px] text-amber-300 tabular-nums">
                      {current.proofMetric}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    {current.caseStudySlug && (
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(current.caseStudySlug!)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-emerald-300 hover:text-teal-200 transition-colors cursor-pointer"
                      >
                        Read Case Study
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <a
                      href={current.proofHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-stone-100 hover:text-emerald-300 transition-colors"
                    >
                      Open Live Site
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[12.5px] text-stone-300">{current.timeline}</span>
                    <button
                      type="button"
                      onClick={() => onOpenContact(current.contactTopic)}
                      className="cta-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 sm:h-10 px-4 rounded-lg text-white text-[14px] sm:text-[13.5px] font-medium transition-all whitespace-nowrap cursor-pointer"
                    >
                      Discuss this build
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
