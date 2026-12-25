import { ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE_REPOS, PROFILE } from '../data/portfolioData';
import { KineticEntry, ScrollDriftBand } from './MotionPrimitives';
import MiniatureGuide from './MiniatureGuide';
import guideOpenSource from '../assets/images/guide_opensource.webp';

const REPO_DIRS = ['left', 'right', 'diag-left', 'diag-right', 'left', 'right'] as const;

export default function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="relative py-20 md:py-28 border-t border-white/12 bg-transparent overflow-x-clip video-text-shadow"
    >
      <ScrollDriftBand
        text="OPEN SOURCE · AI AGENTS · TYPESCRIPT ·"
        direction="left"
        className="mb-8 md:mb-12"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-8 lg:gap-10 mb-10">
          <KineticEntry direction="left" distance={54} className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              05 · CODE — OPEN SOURCE &amp; AGENTS
            </p>
            <h2 className="mt-3 font-display font-semibold text-[2rem] sm:text-[2.5rem] leading-[1.1] tracking-[-0.025em] text-white">
              Inspect the <span className="text-emerald-gradient">code on GitHub.</span>
            </h2>
            <p className="mt-3 text-[15px] text-stone-100 leading-relaxed">
              Selected automation pipelines, autonomous editorial &amp; marketing agents, and
              computer vision repositories maintained under{' '}
              <strong className="font-medium text-white">{PROFILE.githubHandle}</strong>.
            </p>
            <div className="mt-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-emerald-300 hover:text-teal-200 transition-colors whitespace-nowrap shrink-0"
              >
                View All Repositories
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </KineticEntry>

          <MiniatureGuide
            src={guideOpenSource}
            alt="Ashish Mehar typing on a glowing GitHub laptop — Open Source: Peek under the hood — every repo below is real code you can read and fork."
            aspect="portrait"
            direction="right"
            className="mx-auto lg:mx-0"
          />
        </div>

        {/* Open hairline 2-column grid directly over the video (no dark boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {OPEN_SOURCE_REPOS.map((repo, idx) => (
            <KineticEntry
              key={repo.name}
              direction={REPO_DIRS[idx % REPO_DIRS.length]}
              delay={(idx % 2) * 0.06}
              distance={54}
              className="border-t border-white/15"
            >
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-6 h-full flex items-start justify-between gap-4 transition-colors"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono font-semibold text-[15px] text-white group-hover:text-emerald-300 transition-colors break-all">
                      {repo.name}
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300/90">
                      {repo.language}
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-amber-300">{repo.domain}</p>
                  <p className="text-[14px] leading-relaxed text-stone-200 max-w-[50ch]">
                    {repo.description}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-emerald-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
              </a>
            </KineticEntry>
          ))}
        </div>
      </div>
    </section>
  );
}
