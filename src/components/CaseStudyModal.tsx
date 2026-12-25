import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CaseStudyDetail } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudyDetail | null;
  onClose: () => void;
  onOpenContact: (presetTopic?: string) => void;
}

export default function CaseStudyModal({ study, onClose, onOpenContact }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-start justify-center sm:overflow-y-auto bg-black/82 sm:bg-black/75 sm:backdrop-blur-sm p-0 sm:p-6 md:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-4xl max-h-[93dvh] sm:max-h-none overflow-y-auto bg-[#07100d] text-white rounded-t-2xl sm:rounded-2xl border border-emerald-400/20 shadow-2xl sm:my-auto"
          >
            <div className="sticky top-0 z-10 bg-[#07100d] sm:bg-[#07100d]/95 sm:backdrop-blur-md border-b border-white/10 px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
              <span className="font-mono text-[11.5px] text-emerald-300/80 truncate">
                Case Study · /work/{study.slug}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-stone-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-10 space-y-8 sm:space-y-10 safe-pb sm:pb-10">
              <div className="space-y-4">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-emerald-400">
                  {study.kicker}
                </p>
                <h2
                  id="case-study-title"
                  className="font-display font-semibold text-[2rem] sm:text-[2.6rem] leading-[1.08] tracking-[-0.025em] text-white"
                >
                  {study.title}
                </h2>
                <p className="text-[16.5px] text-stone-300 leading-relaxed max-w-2xl">
                  {study.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[13px] text-stone-400">
                  <span>{study.timeline}</span>
                  <span className="text-white/20">·</span>
                  <span>{study.location}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-gradient inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-white text-[13.5px] font-medium transition-all"
                  >
                    Visit Live System
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {study.repoUrl && (
                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-white/15 bg-white/[0.05] text-white text-[13.5px] font-medium hover:bg-white/10 transition-colors"
                    >
                      GitHub Repository
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {study.heroImage && (
                <div className="overflow-hidden rounded-xl border border-emerald-400/20 bg-black aspect-[16/9]">
                  <img
                    src={study.heroImage}
                    alt={study.heroImageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-white/10">
                {study.keyMetrics.map((m) => (
                  <div key={m.label} className="space-y-1">
                    <p className="font-display font-semibold text-[1.45rem] tracking-tight text-amber-300 tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-[12.5px] font-medium text-white">{m.label}</p>
                    <p className="text-[12px] text-stone-400">{m.note}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-stone-400 mb-2">
                    Overview
                  </h3>
                  <p className="text-[15.5px] leading-[1.7] text-stone-200">{study.overview}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                  <div>
                    <h3 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-stone-400 mb-2">
                      The Challenge
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-stone-300">{study.problem}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-emerald-400 mb-2">
                      The Architecture
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-stone-100">{study.solution}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 pt-4 border-t border-white/10">
                <h3 className="font-display font-semibold text-[1.25rem] text-white">
                  End-to-End Pipeline
                </h3>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {study.pipelineSteps.map((s) => (
                    <div
                      key={s.step}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <span className="sm:col-span-1 font-mono text-[12px] font-semibold text-emerald-400 tabular-nums">
                        {s.step}
                      </span>
                      <p className="sm:col-span-4 text-[14.5px] font-semibold text-white">
                        {s.title}
                      </p>
                      <p className="sm:col-span-7 text-[14px] leading-relaxed text-stone-300">
                        {s.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <h3 className="font-display font-semibold text-[1.25rem] text-white">
                  Key Engineering Decisions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {study.engineeringDecisions.map((d) => (
                    <div key={d.title} className="space-y-1.5">
                      <p className="text-[14.5px] font-semibold text-white">{d.title}</p>
                      <p className="text-[14px] leading-relaxed text-stone-300">{d.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <p className="font-mono text-[12px] text-emerald-300/80 max-w-md">
                  {study.stack.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact(`Similar build to ${study.title}`);
                  }}
                  className="cta-gradient inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg text-white text-[13.5px] font-medium transition-all whitespace-nowrap cursor-pointer shrink-0"
                >
                  Build something similar
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
