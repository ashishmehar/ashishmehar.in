import { motion } from 'framer-motion';
import { KineticEntry } from './MotionPrimitives';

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
  delay = 0.06,
}: MiniatureGuideProps) {
  const isLeft = direction === 'left' || direction === 'diag-left';

  return (
    <KineticEntry
      direction={direction}
      delay={delay}
      distance={44}
      className={`relative shrink-0 ${ASPECT_CLASSES[aspect]} select-none ${className}`}
    >
      {/* Subtle ambient emerald halo behind the transparent cutout — no card box or border */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-emerald-500/18 blur-3xl -z-10 pointer-events-none"
      />

      <motion.div
        animate={{
          y: [0, -6, 0],
          rotate: isLeft ? [-0.35, 0.35, -0.35] : [0.35, -0.35, 0.35],
        }}
        transition={{
          duration: 5.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-full h-full gpu-box will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]"
        />
      </motion.div>
    </KineticEntry>
  );
}
