import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface MobileActionBarProps {
  onOpenContact: (presetTopic?: string) => void;
}

export default function MobileActionBar({ onOpenContact }: MobileActionBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#040907]/85 backdrop-blur-xl border-t border-emerald-400/20 px-4 pt-2.5 safe-pb shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.65)]"
          aria-label="Quick mobile actions"
        >
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.email}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.06] text-white active:bg-white/15 shrink-0"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="flex-1 inline-flex items-center justify-center h-11 rounded-xl border border-white/15 bg-white/[0.06] text-white text-[13.5px] font-medium active:bg-white/15"
            >
              View Work
            </a>
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="cta-gradient flex-1 inline-flex items-center justify-center h-11 rounded-xl text-white text-[13.5px] font-medium cursor-pointer"
            >
              Book a Build
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
