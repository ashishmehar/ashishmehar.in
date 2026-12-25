import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface MiniatureGuideProps {
  src: string;
  alt: string;
  aspect?: 'landscape' | 'portrait';
  direction?: 'left' | 'right' | 'up' | 'diag-left' | 'diag-right';
  className?: string;
  delay?: number;
}

const ASPECT_CLASSES: Record<'landscape' | 'portrait', string> = {
  landscape: 'w-full max-w-[420px] sm:max-w-[470px] lg:max-w-[480px] xl:max-w-[520px] aspect-[3/2]',
  portrait: 'w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[335px] aspect-[3/4]',
};

export default function MiniatureGuide({
  src,
  alt,
  aspect = 'landscape',
  direction = 'right',
  className = '',
}: MiniatureGuideProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLeft = direction === 'left' || direction === 'diag-left';
  const isUp = direction === 'up';
  const entryX = isUp ? 0 : isLeft ? -68 : 68;
  const exitX = isUp ? 0 : isLeft ? -48 : 48;
  const entryRotate = isUp ? -1.5 : isLeft ? -5 : 5;
  const exitRotate = isUp ? 1.5 : isLeft ? -3.2 : 3.2;

  // Stably mounted ref drives silky GPU-composited scroll entry, parallax plateau, and depth fade exit
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 0.24, 0.72, 1], [entryX, 0, 0, exitX]);
  const y = useTransform(scrollYProgress, [0, 0.24, 0.72, 1], [46, 0, -14, -58]);
  const scale = useTransform(scrollYProgress, [0, 0.24, 0.5, 0.72, 1], [0.84, 1, 1.03, 1.01, 0.9]);
  const rotate = useTransform(scrollYProgress, [0, 0.24, 0.72, 1], [entryRotate, 0, 0, exitRotate]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.72, 0.94], [0, 1, 1, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.26, 0.7, 0.94], [0, 0.9, 0.9, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.7, 1.08, 1.04, 0.8]);

  return (
    <div
      ref={containerRef}
      className={`relative shrink-0 ${ASPECT_CLASSES[aspect]} select-none ${className}`}
    >
      {/* Breathing ambient emerald halo that fades & blooms in sync with scroll */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity, scale: glowScale }}
        className="absolute inset-[8%] rounded-full bg-emerald-500/24 blur-3xl -z-10 pointer-events-none"
      />

      <motion.div
        style={{ x, y, scale, rotate, opacity }}
        className="w-full h-full gpu-box"
      >
        {/* Continuous gentle levitation + interactive hover lift on desktop */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: isLeft ? [-0.8, 0.8, -0.8] : [0.8, -0.8, 0.8],
            scale: [1, 1.022, 1],
          }}
          whileHover={{ scale: 1.045, y: -4 }}
          transition={{
            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 6.4, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative w-full h-full gpu-box"
        >
          {/* Soft feathered bottom edge so each cutout melts seamlessly into the moving background */}
          <div className="w-full h-full [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain drop-shadow-[0_22px_38px_rgba(0,0,0,0.72)]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
