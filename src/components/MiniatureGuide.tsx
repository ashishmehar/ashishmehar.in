import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface MiniatureGuideProps {
  src: string;
  alt: string;
  aspect?: 'landscape' | 'portrait';
  direction?: 'left' | 'right' | 'up' | 'diag-left' | 'diag-right';
  className?: string;
  delay?: number;
}

const ASPECT_CLASSES: Record<'landscape' | 'portrait', string> = {
  landscape: 'w-full max-w-[390px] sm:max-w-[460px] lg:max-w-[480px] xl:max-w-[520px] aspect-[3/2]',
  portrait: 'w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[335px] aspect-[3/4]',
};

export default function MiniatureGuide({
  src,
  alt,
  aspect = 'landscape',
  direction = 'right',
  className = '',
}: MiniatureGuideProps) {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isLeft = direction === 'left' || direction === 'diag-left';
  const entryX = direction === 'up' ? 0 : isLeft ? -26 : 26;
  const entryRotate = direction === 'up' ? -2 : isLeft ? -4.5 : 4.5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 54, x: entryX, scale: 0.72, rotate: entryRotate }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{
        type: 'spring',
        stiffness: 230,
        damping: 17,
        mass: 0.75,
        opacity: { duration: 0.28, ease: 'easeOut' },
      }}
      className={`relative shrink-0 ${ASPECT_CLASSES[aspect]} select-none gpu-box ${className}`}
    >
      {/* Zero-blur CSS radial glow behind the cutout (identical look, zero mobile GPU blur cost) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.72 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.16 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(16,185,129,0.28) 0%, rgba(16,185,129,0.09) 42%, transparent 72%)',
        }}
      />

      {/* Continuous idle float on desktop; crisp splash pop-up with zero wasted offscreen RAF loops on mobile */}
      {isMobile ? (
        <div className="relative w-full h-full">
          <div className="w-full h-full [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]">
            <img
              src={src}
              alt={alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      ) : (
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: isLeft ? [-0.6, 0.6, -0.6] : [0.6, -0.6, 0.6],
          }}
          whileHover={{ scale: 1.045, y: -5 }}
          transition={{
            y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative w-full h-full gpu-box"
        >
          <div className="w-full h-full [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]">
            <img
              src={src}
              alt={alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.65)]"
            />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
