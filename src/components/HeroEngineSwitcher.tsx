import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Languages,
  RefreshCw,
  ScanFace,
  Sparkles,
} from 'lucide-react';
import { SpotlightSurface } from './MotionPrimitives';

type EngineKey = 'cbt' | 'news' | 'face-ai';

interface HeroEngineSwitcherProps {
  onOpenCaseStudy: (slug: string) => void;
  layoutPrefix?: string;
}

const ENGINE_TABS: { id: EngineKey; label: string; slug: string }[] = [
  { id: 'cbt', label: 'EdTech CBT', slug: 'the-physical-education-cbt' },
  { id: 'news', label: 'AI Newsroom', slug: 'local-news-ai' },
  { id: 'face-ai', label: 'Vision AI', slug: 'swadeshi-mela-face-ai' },
];

export default function HeroEngineSwitcher({
  onOpenCaseStudy,
  layoutPrefix = 'default',
}: HeroEngineSwitcherProps) {
  const [active, setActive] = useState<EngineKey>('cbt');
  const [scanState, setScanState] = useState<'ready' | 'scanning' | 'done'>('ready');
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const currentMeta = ENGINE_TABS.find((t) => t.id === active) ?? ENGINE_TABS[0];

  const handleRunScan = () => {
    setScanState('scanning');
    window.setTimeout(() => setScanState('done'), 750);
  };

  return (
    <SpotlightSurface
      glowColor="rgba(45, 212, 191, 0.14)"
      className="border-t border-white/15 pt-1 text-white video-text-shadow"
    >
      <div className="py-2.5 flex items-center justify-between gap-2 sm:gap-3 border-b border-white/12">
        <div
          role="tablist"
          aria-label="Live capability previews"
          className="flex items-center gap-0.5 sm:gap-1 min-w-0 overflow-x-auto no-scrollbar"
        >
          {ENGINE_TABS.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`relative px-2 sm:px-3 py-1.5 rounded-lg text-[11.5px] sm:text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-stone-400 hover:text-emerald-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`hero-engine-pill-${layoutPrefix}`}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-500/25 to-teal-500/20 border border-emerald-400/30"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(currentMeta.slug)}
          className="inline-flex items-center gap-1 text-[11px] sm:text-[11.5px] font-medium text-emerald-300 hover:text-teal-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer pl-1"
        >
          <span>Breakdown</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="px-0 py-4 min-h-[112px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {active === 'cbt' && (
            <motion.div
              key="cbt"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
            >
              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-teal-300">
                  The Physical Education · +3 / −1 ·{' '}
                  <span className="text-amber-300">₹21 / ₹279</span>
                </p>
                <p className="text-[13.5px] text-stone-200 leading-snug">
                  {lang === 'en'
                    ? 'Q: Which fitness component does the Sit-and-Reach test measure?'
                    : 'प्र: सिट-एंड-रीच परीक्षण फिटनेस के किस घटक को मापता है?'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-[12.5px] font-medium text-emerald-100 hover:bg-emerald-500/25 transition-colors shrink-0 cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-emerald-300" />
                {lang === 'en' ? 'Toggle हिन्दी' : 'Toggle EN'}
              </button>
            </motion.div>
          )}

          {active === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-teal-300" />
                  Autonomous Ingestion · Every 15 min
                </p>
                <span className="font-mono text-[11px] text-amber-300 tabular-nums">68+ feeds</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-0.5">
                {[
                  { label: 'RSS & Press', val: '42', color: 'text-white' },
                  { label: 'Govt Portals', val: '14', color: 'text-teal-300' },
                  { label: 'Deduped AI', val: 'EN/HI', color: 'text-emerald-300' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg bg-white/[0.05] border border-white/[0.08] px-2.5 py-2"
                  >
                    <p
                      className={`font-display font-semibold text-[14px] tabular-nums leading-none ${stat.color}`}
                    >
                      {stat.val}
                    </p>
                    <p className="text-[10.5px] text-stone-400 mt-1 truncate">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {active === 'face-ai' && (
            <motion.div
              key="face-ai"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
            >
              <div className="space-y-1">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-400">
                  Browser Vision Pipeline · Vector Search
                </p>
                {scanState === 'ready' && (
                  <p className="text-[13.5px] text-stone-200 leading-snug">
                    One selfie matches crowd event photos instantly—zero app install.
                  </p>
                )}
                {scanState === 'scanning' && (
                  <p className="text-[13.5px] text-teal-300 leading-snug flex items-center gap-2">
                    <ScanFace className="w-4 h-4 animate-pulse shrink-0" />
                    Matching facial embeddings across gallery…
                  </p>
                )}
                {scanState === 'done' && (
                  <p className="text-[13.5px] text-emerald-300 leading-snug flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>4 crowd matches retrieved (98.4% top score)</span>
                  </p>
                )}
              </div>

              {scanState === 'done' ? (
                <button
                  type="button"
                  onClick={() => setScanState('ready')}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/15 bg-white/[0.07] text-[12.5px] font-medium text-white hover:bg-white/[0.14] transition-colors shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRunScan}
                  disabled={scanState === 'scanning'}
                  className="cta-gradient inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg text-[12.5px] font-medium text-white transition-all shrink-0 cursor-pointer disabled:opacity-70"
                >
                  <ScanFace className="w-3.5 h-3.5" />
                  Try Lookup
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SpotlightSurface>
  );
}
