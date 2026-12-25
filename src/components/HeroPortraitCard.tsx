import { MouseEvent, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Instagram, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/* Desktop 3D Floating Cutout Portrait (Boxless over the live video) */
export function HeroPortraitDesktop() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 20,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setSpot(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 74, scale: 0.9, rotateY: -18 }}
      animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
      transition={{ type: 'spring', stiffness: 95, damping: 16, delay: 0.12 }}
      style={{ perspective: 1100 }}
      className="gpu-box will-change-transform"
    >
      {/* Ambient zero-gravity levitation */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
        className="will-change-transform"
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative cursor-pointer"
        >
          {/* Ambient emerald rim aura blooming behind the transparent cutout — no card box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[10%] top-[16%] rounded-full bg-emerald-500/22 blur-3xl -z-10"
          />

          {/* Floating top status line embedded directly over the video */}
          <div className="mb-2 px-1 flex items-center justify-between gap-2 video-text-shadow">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Open for Projects
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-amber-300">
              Bilaspur, IN
            </span>
          </div>

          <figure className="relative">
            {/* Soft bottom fade so the cutout melts seamlessly onto the moving video */}
            <div className="relative aspect-[11/12] w-full [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]">
              <motion.img
                src={PROFILE.portraitUrl}
                alt={PROFILE.portraitAlt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                animate={{ scale: [1, 1.032, 1] }}
                transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_42px_rgba(0,0,0,0.72)] will-change-transform"
              />

              {/* Subtle interactive cursor specular glow */}
              {spot && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 mix-blend-screen"
                  style={{
                    background: `radial-gradient(220px circle at ${spot.x}px ${spot.y}px, rgba(52, 211, 153, 0.22), transparent 68%)`,
                  }}
                />
              )}
            </div>

            {/* Clean boxless identity caption resting below the feathered edge */}
            <figcaption className="mt-1 px-1 pt-2.5 border-t border-emerald-400/30 flex items-end justify-between gap-3 video-text-shadow">
              <div>
                <p className="font-display font-semibold text-[16.5px] text-white leading-tight">
                  {PROFILE.name}
                </p>
                <p className="text-[12px] text-stone-200 mt-0.5">Developer Bilaspur</p>
              </div>
              <span className="font-mono text-[10.5px] text-emerald-300 text-right leading-tight">
                Full-Stack · AI
                <br />
                Agents · EdTech
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* Mobile & Tablet Full-Presence Hero Portrait Stage (Always mounted with stable scroll ref!) */
export function HeroPortraitMobileStage({ introReady = true }: { introReady?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);

  // Stable ref — NEVER put a changing key on this element so useScroll never detaches
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 26, mass: 0.32 });

  const portraitY = useTransform(smooth, [0, 0.85], [0, -76]);
  const portraitScale = useTransform(smooth, [0, 0.85], [1, 0.86]);
  const portraitOpacity = useTransform(smooth, [0, 0.18, 0.78], [1, 1, 0]);
  const captionY = useTransform(smooth, [0, 0.78], [0, -40]);
  const captionOpacity = useTransform(smooth, [0, 0.14, 0.64], [1, 1, 0]);

  return (
    <div
      ref={stageRef}
      className="lg:hidden relative min-h-[78svh] sm:min-h-[82svh] flex flex-col items-center justify-center pt-4 pb-6"
    >
      {/* Top status line floating cleanly over the moving video */}
      <motion.div
        style={{ opacity: captionOpacity, y: captionY }}
        className="w-full max-w-[440px] mb-3 px-1 gpu-box will-change-transform"
      >
        <motion.div
          initial={false}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.48, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between gap-2 video-text-shadow"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-wider text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Open for Projects
          </span>
          <span className="font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-wider text-amber-300">
            Bilaspur, IN
          </span>
        </motion.div>
      </motion.div>

      {/* Large floating green-rimmed cutout portrait */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale, opacity: portraitOpacity }}
        className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[440px] gpu-box will-change-transform"
      >
        <motion.div
          initial={false}
          animate={introReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 105, damping: 18, delay: 0.08 }}
          className="relative w-full"
        >
          {/* Ambient emerald aura behind Ashish — no dark card box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[8%] top-[14%] rounded-full bg-emerald-500/24 blur-3xl -z-10"
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative aspect-[11/12] min-h-[290px] w-full [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
          >
            <motion.img
              src={PROFILE.portraitUrl}
              alt={PROFILE.portraitAlt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.72)] will-change-transform"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Clean boxless identity caption right below the feathered edge */}
      <motion.div
        style={{ y: captionY, opacity: captionOpacity }}
        className="w-full max-w-[330px] sm:max-w-[400px] gpu-box will-change-transform"
      >
        <motion.div
          initial={false}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.52, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="text-center pt-3 border-t border-emerald-400/35 video-text-shadow"
        >
          <h1 className="font-display font-semibold text-[1.75rem] sm:text-[2.15rem] leading-tight tracking-[-0.025em] text-white">
            {PROFILE.name}
          </h1>
          <p className="mt-1 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-emerald-300">
            Full-Stack &amp; AI Systems Engineer
          </p>
          <p className="mt-1 text-[12.5px] sm:text-[13px] text-stone-200/90">
            Founder, Developer Bilaspur · Building for the web
          </p>

          <div className="mt-3.5 flex items-center justify-center gap-4">
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram — @ashishmehar.in"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-400/25 bg-[#060d0b]/70 text-[12px] font-medium text-stone-100 hover:text-emerald-300 hover:border-emerald-300/60 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-emerald-300" />
              <span>Instagram</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn — Ashish Mehar"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-400/25 bg-[#060d0b]/70 text-[12px] font-medium text-stone-100 hover:text-emerald-300 hover:border-emerald-300/60 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-emerald-300" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-emerald-300/90">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            <span>Scroll to explore</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
