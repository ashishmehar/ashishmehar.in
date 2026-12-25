import { MouseEvent, ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

/* ============================================================================
   1. Top Scroll Progress Bar
   ============================================================================ */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#059669] via-[#14b8a6] to-[#34d399]"
    />
  );
}

/* ============================================================================
   2. Scroll-Scrubbed Whole-Element Flow (Entry + Sharp Focus Plateau + Exit)
      - Entry zone (0 -> 0.14): Glides in from direction, scales up to 1
      - Focus zone (0.14 -> 0.80): 100% solid, razor-sharp, flat for easy reading
      - Exit zone (0.80 -> 1.0): Depth Recede (scale 1->0.94, drift up, fade out)
        + Mirrored Side-Drift back toward original edge
      Works identically scrolling DOWN and back UP at locked 60fps on mobile!
   ============================================================================ */
export type KineticDirection =
  | 'left'
  | 'right'
  | 'up'
  | 'down'
  | 'diag-left'
  | 'diag-right'
  | 'pop';

interface KineticEntryProps {
  children: ReactNode;
  direction?: KineticDirection;
  delay?: number;
  distance?: number;
  immediate?: boolean;
  sheen?: boolean;
  className?: string;
}

const ENTRY_EXIT_VECTORS: Record<
  KineticDirection,
  (d: number) => {
    inX: number;
    inY: number;
    inRot: number;
    inScale: number;
    outX: number;
    outY: number;
    outRot: number;
    outScale: number;
  }
> = {
  left: (d) => ({
    inX: -d,
    inY: 16,
    inRot: -2.0,
    inScale: 0.94,
    outX: -d * 0.65,
    outY: -28,
    outRot: -1.4,
    outScale: 0.94,
  }),
  right: (d) => ({
    inX: d,
    inY: 16,
    inRot: 2.0,
    inScale: 0.94,
    outX: d * 0.65,
    outY: -28,
    outRot: 1.4,
    outScale: 0.94,
  }),
  up: (d) => ({
    inX: 0,
    inY: d * 0.85,
    inRot: 0,
    inScale: 0.94,
    outX: 0,
    outY: -34,
    outRot: 0,
    outScale: 0.94,
  }),
  down: (d) => ({
    inX: 0,
    inY: -d * 0.65,
    inRot: 0,
    inScale: 0.95,
    outX: 0,
    outY: -28,
    outRot: 0,
    outScale: 0.94,
  }),
  'diag-left': (d) => ({
    inX: -d * 0.8,
    inY: d * 0.55,
    inRot: -2.4,
    inScale: 0.92,
    outX: -d * 0.55,
    outY: -30,
    outRot: -1.5,
    outScale: 0.93,
  }),
  'diag-right': (d) => ({
    inX: d * 0.8,
    inY: d * 0.55,
    inRot: 2.4,
    inScale: 0.92,
    outX: d * 0.55,
    outY: -30,
    outRot: 1.5,
    outScale: 0.93,
  }),
  pop: () => ({
    inX: 0,
    inY: 28,
    inRot: -0.8,
    inScale: 0.88,
    outX: 0,
    outY: -26,
    outRot: 0.6,
    outScale: 0.94,
  }),
};

function ScrollFlowElementDesktop({
  children,
  direction = 'up',
  distance = 52,
  className = '',
}: {
  children: ReactNode;
  direction: KineticDirection;
  distance: number;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const v = ENTRY_EXIT_VECTORS[direction](distance);

  const x = useTransform(scrollYProgress, [0, 0.14, 0.58, 0.98], [v.inX, 0, 0, v.outX * 1.3]);
  const y = useTransform(scrollYProgress, [0, 0.14, 0.58, 0.98], [v.inY, 0, 0, v.outY * 1.6]);
  const scale = useTransform(scrollYProgress, [0, 0.14, 0.58, 0.98], [v.inScale, 1, 1, 0.88]);
  const rotate = useTransform(scrollYProgress, [0, 0.14, 0.58, 0.98], [v.inRot, 0, 0, v.outRot * 1.3]);
  const opacity = useTransform(scrollYProgress, [0, 0.13, 0.56, 0.82, 0.96], [0, 1, 1, 0.22, 0]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ x, y, scale, rotate, opacity }}
        className="gpu-box h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Adaptive scroll-flow wrapper:
 * - Mobile (<768px): native IntersectionObserver whileInView (0ms scroll-tick JS overhead!)
 * - Desktop (>=768px): continuous scroll-scrubbed entry, focus plateau & depth exit
 */
function ScrollFlowElement({
  children,
  direction = 'up',
  distance = 52,
  className = '',
}: {
  children: ReactNode;
  direction: KineticDirection;
  distance: number;
  className: string;
}) {
  const isMobile = useIsMobileViewport();

  if (isMobile) {
    const shiftX = direction === 'left' || direction === 'diag-left' ? -18 : direction === 'right' || direction === 'diag-right' ? 18 : 0;
    return (
      <div className={className}>
        <motion.div
          initial={{ opacity: 0, x: shiftX, y: 20 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="h-full"
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <ScrollFlowElementDesktop direction={direction} distance={distance} className={className}>
      {children}
    </ScrollFlowElementDesktop>
  );
}

export function KineticEntry({
  children,
  direction = 'up',
  delay = 0,
  distance = 52,
  immediate = false,
  className = '',
}: KineticEntryProps) {
  // Hero/above-the-fold mount animation mode (paired with HeroSection's own scroll exit)
  if (immediate) {
    const v = ENTRY_EXIT_VECTORS[direction](distance);
    return (
      <motion.div
        initial={{
          opacity: 0,
          x: v.inX,
          y: v.inY,
          rotate: v.inRot,
          scale: v.inScale,
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 112,
          damping: 17,
          mass: 0.85,
          delay,
        }}
        className={`gpu-box will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <ScrollFlowElement direction={direction} distance={distance} className={className}>
      {children}
    </ScrollFlowElement>
  );
}

/* ============================================================================
   3. Alternating Scroll-Flow Row Item (Lists, Timelines & Index Rows)
   ============================================================================ */
interface FloatItemProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

export function FloatItem({ children, index = 0, className = '' }: FloatItemProps) {
  const dir: KineticDirection = index % 2 === 0 ? 'left' : 'right';
  return (
    <ScrollFlowElement direction={dir} distance={42} className={className}>
      {children}
    </ScrollFlowElement>
  );
}

/* ============================================================================
   4. Whole-Element Vertical Depth Flow Reveal
   ============================================================================ */
interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({ children, className = '', y = 38 }: RevealProps) {
  return (
    <ScrollFlowElement direction="up" distance={y} className={className}>
      {children}
    </ScrollFlowElement>
  );
}

/* ============================================================================
   5. Scroll-Velocity Parallax Drift Band (Slants & Accelerates with Scroll Speed)
   ============================================================================ */
interface ScrollDriftBandProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}

function ScrollDriftBandDesktop({
  text,
  direction = 'left',
  className = '',
}: ScrollDriftBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY, scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? ['8%', '-12%'] : ['-12%', '8%']
  );

  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 32,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [10, 0, -10]);
  const scaleX = useTransform(smoothVelocity, [-1800, 0, 1800], [1.05, 1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.58, 0.92], [0, 1, 0.92, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`overflow-x-clip pointer-events-none select-none ${className}`}
    >
      <motion.p
        style={{ x, skewX, scaleX, opacity, textShadow: 'none' }}
        className="font-display font-bold text-[3rem] sm:text-[5.5rem] lg:text-[7.5rem] leading-none tracking-[-0.04em] whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-emerald-300/38 via-teal-200/28 to-emerald-400/18 will-change-transform origin-center"
      >
        {text}
      </motion.p>
    </div>
  );
}

export function ScrollDriftBand({
  text,
  direction = 'left',
  className = '',
}: ScrollDriftBandProps) {
  const isMobile = useIsMobileViewport();

  if (isMobile) {
    return (
      <div
        aria-hidden="true"
        className={`overflow-x-clip pointer-events-none select-none ${className}`}
      >
        <p className="font-display font-bold text-[2.4rem] leading-none tracking-[-0.04em] whitespace-nowrap text-emerald-300/22">
          {text}
        </p>
      </div>
    );
  }

  return <ScrollDriftBandDesktop text={text} direction={direction} className={className} />;
}

/* ============================================================================
   6. Numeric Count-Up (Used inside Hero metric stats)
   ============================================================================ */
interface CountUpValueProps {
  value: string;
  className?: string;
}

export function CountUpValue({ value, className = '' }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  const match = value.match(/^([\d,]+)(.*)$/);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState<string>(match ? `0${suffix}` : value);

  useEffect(() => {
    if (targetNum === null || !isInView) return;

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(targetNum * eased);
      setDisplay(`${current.toLocaleString('en-US')}${suffix}`);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, targetNum, suffix, value]);

  return (
    <span ref={ref} className={className}>
      {targetNum === null ? value : display}
    </span>
  );
}

/* ============================================================================
   7. Spotlight Hover Glow (Desktop cursor sheen inside interactive panels)
   ============================================================================ */
interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function SpotlightSurface({
  children,
  className = '',
  glowColor = 'rgba(52, 211, 153, 0.14)',
}: SpotlightSurfaceProps) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords(null)}
      className={`relative overflow-hidden ${className}`}
    >
      {coords && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -inset-px transition-opacity duration-300 z-0"
          style={{
            background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* ============================================================================
   8. Infinite Kinetic Ticker Strip
   ============================================================================ */
export function KineticTicker({ items }: { items: string[] }) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Core engineering capabilities"
      className="marquee-wrapper relative bg-[#040907]/90 md:bg-[#040907]/60 md:backdrop-blur-md text-stone-200 border-y border-emerald-400/20 overflow-hidden py-3.5 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#040907]/90 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#040907]/90 to-transparent z-10"
      />
      <div className="animate-marquee flex items-center gap-10 pr-10">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-mono text-[12px] sm:text-[12.5px] uppercase tracking-[0.14em] text-stone-200 whitespace-nowrap">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
