import { ReactNode, useEffect, useRef, useState } from 'react';
import { MotionValue, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Copy, Instagram, Linkedin } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolioData';
import HeroEngineSwitcher from './HeroEngineSwitcher';
import { HeroPortraitDesktop, HeroPortraitMobileStage } from './HeroPortraitCard';
import { CountUpValue, KineticEntry } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenContact: (presetTopic?: string) => void;
  onOpenCaseStudy: (slug: string) => void;
  introReady?: boolean;
}

const METRIC_DIRS = ['left', 'diag-left', 'diag-right', 'right'] as const;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

interface HeroScrollLayerProps {
  progress: MotionValue<number>;
  range: [number, number];
  outX?: number;
  outY?: number;
  outScale?: number;
  outRotate?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Desktop: drives an individual hero element independently along the hero scroll range
 * so each peels away in its own direction, speed, and fade window scrolling down —
 * and reassembles cleanly in reverse scrolling back up.
 */
function HeroScrollLayer({
  progress,
  range,
  outX = 0,
  outY = -58,
  outScale = 0.9,
  outRotate = 0,
  className = '',
  children,
}: HeroScrollLayerProps) {
  const [start, end] = range;
  const x = useTransform(progress, [0, start, end], [0, 0, outX]);
  const y = useTransform(progress, [0, start, end], [0, 0, outY]);
  const scale = useTransform(progress, [0, start, end], [1, 1, outScale]);
  const rotate = useTransform(progress, [0, start, end], [0, 0, outRotate]);
  const opacity = useTransform(
    progress,
    [0, start, start + (end - start) * 0.55, end],
    [1, 1, 0.35, 0]
  );

  return (
    <motion.div
      style={{ x, y, scale, rotate, opacity }}
      className={`gpu-box will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Adaptive hero item wrapper:
 * - Desktop: independent staggered peel tied to hero top-exit progress
 * - Mobile/Tablet: independent scroll-scrubbed entry, focus plateau & exit fade
 *   so every item glides in individually right after the large portrait stage!
 */
function AdaptiveHeroItem({
  isDesktop,
  progress,
  range,
  outX,
  outY,
  outScale,
  outRotate,
  mobileDirection,
  desktopDirection,
  delay,
  distance = 52,
  className = '',
  children,
}: HeroScrollLayerProps & {
  isDesktop: boolean;
  mobileDirection: 'left' | 'right' | 'up' | 'diag-left' | 'diag-right' | 'pop';
  desktopDirection: 'left' | 'right' | 'up' | 'diag-left' | 'diag-right' | 'pop';
  delay: number;
  distance?: number;
}) {
  if (!isDesktop) {
    return (
      <KineticEntry
        direction={mobileDirection}
        distance={distance}
        className={className}
      >
        {children}
      </KineticEntry>
    );
  }

  return (
    <HeroScrollLayer
      progress={progress}
      range={range}
      outX={outX}
      outY={outY}
      outScale={outScale}
      outRotate={outRotate}
      className={className}
    >
      <KineticEntry immediate direction={desktopDirection} delay={delay} distance={distance}>
        {children}
      </KineticEntry>
    </HeroScrollLayer>
  );
}

export default function HeroSection({
  onOpenContact,
  onOpenCaseStudy,
  introReady = true,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const isDesktop = useIsDesktop();
  const heroRef = useRef<HTMLElement>(null);

  // Shared hero scroll progress for desktop staggered peel
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothExit = useSpring(scrollYProgress, { stiffness: 175, damping: 26, mass: 0.32 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked fallback ignored
    }
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 overflow-x-clip"
    >
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 md:px-10 my-auto">
        {/* Mobile & Tablet: Cinematic full-presence portrait stage appears FIRST */}
        {!isDesktop && <HeroPortraitMobileStage introReady={introReady} />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-4 lg:mt-0">
          {/* Narrative column: Every element scrolls independently on both mobile/tab & desktop */}
          <div
            className={`lg:col-span-7 xl:col-span-8 space-y-6 transition-opacity duration-300 ${
              isDesktop && !introReady ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {/* 1. Identity bar (desktop only — mobile/tab showcases Ashish Mehar under the big portrait) */}
            {isDesktop && (
              <HeroScrollLayer
                progress={smoothExit}
                range={[0.02, 0.32]}
                outX={-48}
                outY={-56}
                outScale={0.91}
                outRotate={-1.1}
              >
                <KineticEntry immediate direction="left" delay={0.04} distance={54}>
                  <div className="flex items-center gap-4 video-text-shadow">
                    <div className="min-w-0">
                      <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] sm:text-[13px] font-mono tracking-wide text-emerald-300">
                        <h1 className="font-semibold text-white">{PROFILE.name}</h1>
                        <span className="text-emerald-400/75">·</span>
                        <span>FULL-STACK &amp; AI SYSTEMS ENGINEER</span>
                      </div>
                      <p className="text-[12px] text-stone-200/90 mt-0.5">
                        Founder, Developer Bilaspur · Building from Bilaspur, Chhattisgarh, India
                      </p>
                    </div>
                  </div>
                </KineticEntry>
              </HeroScrollLayer>
            )}

            {/* 2. Hero display value proposition */}
            <AdaptiveHeroItem
              isDesktop={isDesktop}
              progress={smoothExit}
              range={[0.07, 0.4]}
              outX={58}
              outY={-74}
              outScale={0.89}
              outRotate={1.3}
              mobileDirection="left"
              desktopDirection="right"
              delay={0.12}
              distance={60}
            >
              <p className="font-display font-semibold text-[2.2rem] sm:text-[3.2rem] lg:text-[3.9rem] xl:text-[4.35rem] leading-[1.04] tracking-[-0.035em] text-white text-balance">
                <span className="video-text-shadow">I engineer </span>
                <span className="text-emerald-gradient">full-stack software,</span>{' '}
                <span className="text-emerald-gradient">AI agents</span>
                <span className="video-text-shadow"> &amp; real-world web systems.</span>
              </p>
            </AdaptiveHeroItem>

            {/* 3. Value proposition paragraph */}
            <AdaptiveHeroItem
              isDesktop={isDesktop}
              progress={smoothExit}
              range={[0.16, 0.5]}
              outX={-54}
              outY={-64}
              outScale={0.9}
              outRotate={-1.0}
              mobileDirection="right"
              desktopDirection="left"
              delay={0.2}
              distance={52}
            >
              <p className="text-[15.5px] sm:text-[17.5px] leading-[1.6] text-stone-100 max-w-[58ch] video-text-shadow">
                I turn complex operational problems into fast, reliable products—combining{' '}
                <strong className="font-semibold text-white">React 19 &amp; TypeScript UIs</strong>,{' '}
                <strong className="font-semibold text-white">
                  serverless backends &amp; UPI payments
                </strong>
                , <strong className="font-semibold text-white">autonomous scraping pipelines</strong>,
                and <strong className="font-semibold text-white">computer vision AI</strong>.
              </p>
            </AdaptiveHeroItem>

            {/* 4. CTA buttons */}
            <AdaptiveHeroItem
              isDesktop={isDesktop}
              progress={smoothExit}
              range={[0.25, 0.59]}
              outX={24}
              outY={-58}
              outScale={0.86}
              outRotate={0.7}
              mobileDirection="up"
              desktopDirection="pop"
              delay={0.28}
              distance={42}
            >
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <a
                  href="#skills"
                  className="cta-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 sm:h-11 px-5 rounded-xl text-white text-[14.5px] sm:text-[14px] font-medium transition-all whitespace-nowrap"
                >
                  See What I Know &amp; Build
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 sm:h-11 px-5 rounded-xl bg-black/48 md:bg-black/25 md:backdrop-blur-sm border border-white/25 text-white text-[14.5px] sm:text-[14px] font-medium hover:bg-white/15 hover:border-emerald-300/50 transition-all whitespace-nowrap cursor-pointer"
                >
                  Start a Conversation
                </button>
              </div>
            </AdaptiveHeroItem>

            {/* 5. Direct contact & social links row */}
            <AdaptiveHeroItem
              isDesktop={isDesktop}
              progress={smoothExit}
              range={[0.33, 0.66]}
              outX={46}
              outY={-48}
              outScale={0.92}
              outRotate={0.9}
              mobileDirection="left"
              desktopDirection="left"
              delay={0.34}
              distance={44}
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-stone-200 video-text-shadow">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-stone-100 hover:text-emerald-300 transition-colors cursor-pointer py-1"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-stone-100 hover:text-emerald-300 transition-colors py-1"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-stone-100 hover:text-emerald-300 transition-colors py-1"
                >
                  <Linkedin className="w-3.5 h-3.5 text-emerald-300/90" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-stone-100 hover:text-emerald-300 transition-colors py-1"
                >
                  <Instagram className="w-3.5 h-3.5 text-emerald-300/90" />
                  <span>Instagram</span>
                </a>

                <a
                  href={PROFILE.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-stone-100 hover:text-emerald-300 transition-colors py-1"
                >
                  Developer Bilaspur
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </AdaptiveHeroItem>

            {/* 6. Interactive capability switcher */}
            <AdaptiveHeroItem
              isDesktop={isDesktop}
              progress={smoothExit}
              range={[0.42, 0.78]}
              outX={-50}
              outY={-52}
              outScale={0.9}
              outRotate={-1.0}
              mobileDirection="diag-right"
              desktopDirection="diag-right"
              delay={0.4}
              distance={48}
              className="max-w-2xl"
            >
              <HeroEngineSwitcher onOpenCaseStudy={onOpenCaseStudy} layoutPrefix="hero" />
            </AdaptiveHeroItem>
          </div>

          {/* Right column (desktop): Floating portrait peels smoothly right & recedes on scroll exit */}
          {isDesktop && (
            <HeroScrollLayer
              progress={smoothExit}
              range={[0.1, 0.68]}
              outX={66}
              outY={-68}
              outScale={0.85}
              outRotate={1.8}
              className={`lg:col-span-5 xl:col-span-4 transition-opacity duration-300 ${
                introReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <HeroPortraitDesktop />
            </HeroScrollLayer>
          )}
        </div>
      </div>

      {/* Bottom proof strip: Scroll-scrubbed flow on exit and re-entry */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 md:px-10 mt-10 pt-6 border-t border-white/15">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
          {PROOF_METRICS.map((item, idx) => (
            <KineticEntry
              key={item.label}
              direction={METRIC_DIRS[idx % METRIC_DIRS.length]}
              distance={44}
            >
              <div className="space-y-1">
                <p
                  className={`font-display font-semibold text-[1.6rem] sm:text-[2.1rem] leading-none tracking-[-0.03em] tabular-nums ${
                    idx === 1
                      ? 'text-emerald-gradient'
                      : idx === 2
                        ? 'text-amber-300 video-text-shadow'
                        : 'text-white video-text-shadow'
                  }`}
                >
                  <CountUpValue value={item.value} />
                </p>
                <p className="text-[12.5px] sm:text-[13.5px] font-medium text-white leading-snug video-text-shadow">
                  {item.label}
                </p>
                <p className="text-[11.5px] text-stone-300 leading-snug video-text-shadow">
                  {item.context}
                </p>
              </div>
            </KineticEntry>
          ))}
        </div>

        <KineticEntry direction="up" distance={22}>
          <div className="mt-6 flex items-center justify-center sm:justify-start gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300/90 video-text-shadow">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>Scroll to launch the laptop sequence</span>
          </div>
        </KineticEntry>
      </div>
    </section>
  );
}
