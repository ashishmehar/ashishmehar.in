import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import {
  CbtExamDemo,
  FaceAiDemo,
  JungleTakVisual,
  KhetiAiVisual,
  NewsFeedVisual,
} from './InteractiveDemos';
import { FloatItem, KineticEntry, ScrollDriftBand } from './MotionPrimitives';
import MiniatureGuide from './MiniatureGuide';
import guideWork from '../assets/images/guide_work.webp';

interface SystemsShowcaseProps {
  onOpenCaseStudy: (slug: string) => void;
}

function renderDemo(project: ProjectItem) {
  if (project.interactiveDemo === 'cbt') return <CbtExamDemo />;
  if (project.interactiveDemo === 'news') return <NewsFeedVisual />;
  if (project.interactiveDemo === 'kheti') return <KhetiAiVisual />;
  if (project.interactiveDemo === 'face-ai') return <FaceAiDemo />;
  if (project.interactiveDemo === 'jungletak') return <JungleTakVisual />;
  return null;
}

function FlagshipFeatureRow({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  index: number;
  onOpenCaseStudy: (slug: string) => void;
}) {
  const [viewMode, setViewMode] = useState<'demo' | 'photo'>('demo');
  const reversed = index % 2 === 1;

  return (
    <article className="py-12 md:py-16 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Narrative column embedded directly on video — no text box */}
      <KineticEntry
        direction={reversed ? 'right' : 'left'}
        delay={0.04}
        distance={60}
        className={`lg:col-span-5 video-text-shadow ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="flex flex-col justify-between gap-6 h-full">
          <div className="space-y-4">
            <p className="font-mono text-[12px] text-stone-200">
              <span className="text-emerald-300 font-semibold">0{index + 1}</span>
              <span className="mx-2 text-white/30">·</span>
              {project.kicker}
            </p>

            <h3 className="font-display font-semibold text-[1.85rem] sm:text-[2.2rem] leading-[1.1] tracking-[-0.025em] text-white">
              {project.title}
            </h3>

            <p className="text-[15.5px] leading-[1.65] text-stone-100">{project.summary}</p>

            {project.context && (
              <p className="text-[13.5px] text-stone-200">
                <strong className="font-medium text-white">Deployment:</strong> {project.context}
              </p>
            )}

            <p className="pt-3 border-t border-white/15 text-[14px] leading-[1.6] text-stone-100">
              <strong className="font-semibold text-white">How it works:</strong>{' '}
              {project.engineering}
            </p>

            {project.scale && (
              <p className="font-mono text-[12.5px] font-medium text-amber-300 tabular-nums">
                {project.scale}
              </p>
            )}

            <p className="text-[12px] font-mono text-emerald-300 pt-1">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-3 pt-1">
            {project.caseStudySlug && (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project.caseStudySlug!)}
                className="cta-gradient w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-11 sm:h-10 px-4 rounded-lg text-white text-[14px] sm:text-[13.5px] font-medium transition-all cursor-pointer"
              >
                Technical Breakdown
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            <div className="flex items-center gap-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-1.5 text-[13.5px] font-medium text-white hover:text-emerald-300 transition-colors"
              >
                Visit Live
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1.5 text-[13.5px] font-medium text-stone-200 hover:text-white transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </KineticEntry>

      {/* Interactive demo / photo viewport */}
      <KineticEntry
        direction={reversed ? 'left' : 'right'}
        delay={0.08}
        distance={60}
        className={`lg:col-span-7 space-y-3 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div className="flex items-center justify-between gap-2.5 px-1 pb-1">
          <span className="font-mono text-[11.5px] text-emerald-200/90 truncate">
            {project.liveLabel}
          </span>

          {project.image && (
            <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#060d0b]/95 md:bg-[#060d0b]/90 md:backdrop-blur-md p-0.5 text-[11.5px] sm:text-[12px] font-medium shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('demo')}
                className={`px-3 py-1.5 min-h-[32px] rounded-md transition-all cursor-pointer ${
                  viewMode === 'demo'
                    ? 'bg-emerald-500 text-[#040907] font-semibold shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                Interactive
              </button>
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`px-3 py-1.5 min-h-[32px] rounded-md transition-all cursor-pointer ${
                  viewMode === 'photo'
                    ? 'bg-emerald-500 text-[#040907] font-semibold shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                Photo
              </button>
            </div>
          )}
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#050c09]/96 shadow-[0_24px_60px_-28px_rgba(16,185,129,0.28)]">
          {viewMode === 'photo' && project.image ? (
            <div className="relative aspect-[16/10] w-full bg-[#050c09]">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#040907]/80 via-[#040907]/25 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-mono text-stone-200/90">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Production Preview
                </span>
                <span className="text-emerald-300 truncate">{project.liveLabel}</span>
              </div>
            </div>
          ) : (
            renderDemo(project)
          )}
        </div>
      </KineticEntry>
    </article>
  );
}

function IndexRow({
  project,
  numLabel,
  isExpanded,
  onToggle,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  numLabel: string;
  isExpanded: boolean;
  onToggle: () => void;
  onOpenCaseStudy: (slug: string) => void;
}) {
  const [tab, setTab] = useState<'demo' | 'photo'>(project.image ? 'photo' : 'demo');

  return (
    <div className="border-t border-white/15 last:border-b">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="w-full py-5 sm:py-6 text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group cursor-pointer"
      >
        <span className="md:col-span-1 font-mono text-[12px] text-emerald-300 tabular-nums">
          {numLabel}
        </span>

        <div className="md:col-span-4 space-y-0.5">
          <h4 className="font-display font-semibold text-[1.25rem] tracking-tight text-white group-hover:text-emerald-300 transition-colors">
            {project.title}
          </h4>
          <p className="font-mono text-[11.5px] text-stone-300">{project.liveLabel}</p>
        </div>

        <p className="md:col-span-5 text-[14.5px] leading-relaxed text-stone-200">
          {project.shortTitle} — {project.kicker}
        </p>

        <div className="md:col-span-2 flex items-center md:justify-end gap-2 text-[13px] font-medium text-stone-200 group-hover:text-white transition-colors">
          <span>{isExpanded ? 'Hide' : 'Details'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isExpanded ? 'rotate-180 text-emerald-300' : ''
            }`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 md:pl-[8.333%] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-[15px] leading-[1.65] text-stone-100">{project.summary}</p>
                <p className="text-[13.5px] leading-[1.6] text-stone-200">
                  <strong className="font-medium text-white">System note:</strong>{' '}
                  {project.engineering}
                </p>
                <p className="font-mono text-[12px] text-emerald-300">
                  {project.stack.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  {project.caseStudySlug && (
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.caseStudySlug!)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-emerald-300 hover:text-teal-200 transition-colors cursor-pointer"
                    >
                      Read Case Study
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-white hover:text-emerald-300 transition-colors"
                  >
                    Visit {project.liveLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13.5px] font-medium text-stone-200 hover:text-white transition-colors"
                    >
                      Source Code
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                {project.image && project.interactiveDemo && (
                  <div className="flex justify-end">
                    <div className="inline-flex items-center rounded-lg border border-white/20 bg-black/30 p-0.5 text-[11.5px] font-medium">
                      <button
                        type="button"
                        onClick={() => setTab('photo')}
                        className={`px-2.5 py-1 rounded-md cursor-pointer ${
                          tab === 'photo'
                            ? 'bg-emerald-500 text-[#040907] font-semibold'
                            : 'text-stone-200 hover:text-white'
                        }`}
                      >
                        Photo
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab('demo')}
                        className={`px-2.5 py-1 rounded-md cursor-pointer ${
                          tab === 'demo'
                            ? 'bg-emerald-500 text-[#040907] font-semibold'
                            : 'text-stone-200 hover:text-white'
                        }`}
                      >
                        Interactive
                      </button>
                    </div>
                  </div>
                )}

                {tab === 'demo' && project.interactiveDemo ? (
                  <div className="overflow-hidden rounded-xl border border-emerald-400/20">
                    {renderDemo(project)}
                  </div>
                ) : project.image ? (
                  <div className="overflow-hidden rounded-xl border border-emerald-400/20 bg-[#060d0b] aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                ) : project.interactiveDemo ? (
                  <div className="overflow-hidden rounded-xl border border-emerald-400/20">
                    {renderDemo(project)}
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SystemsShowcase({ onOpenCaseStudy }: SystemsShowcaseProps) {
  const flagships = PROJECTS.filter((p) => p.tier === 'A');
  const indexProjects = PROJECTS.filter((p) => p.tier !== 'A');
  const [expandedId, setExpandedId] = useState<string>(indexProjects[0]?.id ?? '');

  return (
    <section
      id="work"
      className="relative py-20 md:py-28 border-t border-white/12 bg-transparent overflow-x-clip video-text-shadow"
    >
      <ScrollDriftBand
        text="SELECTED WORK · PRODUCTION SYSTEMS ·"
        direction="right"
        className="mb-8 md:mb-12"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-8 lg:gap-10 mb-10">
          <KineticEntry direction="left" distance={54} className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              03 · BUILD — SELECTED SYSTEMS
            </p>
            <h2 className="mt-3 font-display font-semibold text-[1.9rem] sm:text-[2.65rem] leading-[1.08] tracking-[-0.025em] text-white text-balance">
              Diverse systems shipped across{' '}
              <span className="text-emerald-gradient">EdTech, AI &amp; the web.</span>
            </h2>
            <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] text-stone-100 max-w-xl leading-relaxed">
              Every build below is live on its own domain. Explore the interactive demos, photos,
              and technical breakdowns across my product range.
            </p>
          </KineticEntry>
          <MiniatureGuide
            src={guideWork}
            alt="Ashish Mehar presenting Selected Work Showcase: Play with the interactive demos right below to see how each platform feels."
            aspect="landscape"
            direction="right"
            className="mx-auto lg:mx-0"
          />
        </div>

        <div>
          {flagships.map((project, idx) => (
            <FlagshipFeatureRow
              key={project.id}
              project={project}
              index={idx}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>

        {/* Open hairline expandable index directly over the video */}
        <KineticEntry direction="up" distance={44} className="mt-16 pt-10 border-t border-white/15">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
            <h3 className="font-display font-semibold text-[1.4rem] sm:text-[1.6rem] tracking-tight text-white">
              <span className="text-emerald-gradient">Agri-Tech, Vision AI</span> &amp; Institutional
              Builds
            </h3>
            <span className="font-mono text-[12px] text-stone-300">
              03 — 06 · Select a row to inspect
            </span>
          </div>

          <div>
            {indexProjects.map((project, idx) => (
              <FloatItem key={project.id} index={idx}>
                <IndexRow
                  project={project}
                  numLabel={`0${idx + 3}`}
                  isExpanded={expandedId === project.id}
                  onToggle={() =>
                    setExpandedId((prev) => (prev === project.id ? '' : project.id))
                  }
                  onOpenCaseStudy={onOpenCaseStudy}
                />
              </FloatItem>
            ))}
          </div>
        </KineticEntry>
      </div>
    </section>
  );
}
