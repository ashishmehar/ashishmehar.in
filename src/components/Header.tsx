import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onOpenContact: (presetTopic?: string) => void;
  isSubPage?: boolean;
  onNavigateHome?: (hash?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Systems', href: '#approach' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Connect', href: '#connect' },
];

const CHAPTER_LIST = [
  { id: 'top', label: 'Intro' },
  { id: 'skills', label: 'Mastery' },
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Systems' },
  { id: 'open-source', label: 'Code' },
  { id: 'connect', label: 'Connect' },
];

export default function Header({ onOpenContact, isSubPage = false, onNavigateHome }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState('Intro');
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ticking = false;
    let lastScrolled = false;
    let lastChapter = CHAPTER_LIST[0].label;
    let lastPct = -1;
    let maxScrollCache = 1;
    let chapterOffsets: { label: string; top: number }[] = [];

    const measureLayout = () => {
      maxScrollCache = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      chapterOffsets = CHAPTER_LIST.map((ch) => {
        const el = document.getElementById(ch.id);
        return {
          label: ch.label,
          top: el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY,
        };
      });
    };

    const updateScrollState = () => {
      ticking = false;
      const y = window.scrollY;
      const nextScrolled = y > 24;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      const nextPct = Math.round(Math.min(1, Math.max(0, y / maxScrollCache)) * 100);
      if (pctRef.current && nextPct !== lastPct) {
        lastPct = nextPct;
        pctRef.current.textContent = `${nextPct}%`;
      }

      const probeY = y + window.innerHeight * 0.36;
      let matched = CHAPTER_LIST[0].label;
      for (let i = 0; i < chapterOffsets.length; i += 1) {
        if (chapterOffsets[i].top <= probeY) {
          matched = chapterOffsets[i].label;
        }
      }
      if (matched !== lastChapter) {
        lastChapter = matched;
        setActiveChapter(matched);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollState);
      }
    };

    const onResize = () => {
      measureLayout();
      onScroll();
    };

    measureLayout();
    updateScrollState();

    const resizeObserver = new ResizeObserver(() => {
      measureLayout();
    });
    resizeObserver.observe(document.body);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#040907]/95 md:bg-[#040907]/82 md:backdrop-blur-lg border-b border-emerald-400/15'
          : 'bg-gradient-to-b from-[#040907]/65 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 h-14 md:h-16 flex items-center justify-between gap-3">
        <a
          href={isSubPage ? '/' : '#top'}
          onClick={(e) => {
            setMobileOpen(false);
            if (isSubPage && onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="font-display font-semibold text-[15.5px] md:text-[16px] tracking-tight text-white hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Mobile / tablet live chapter + progress indicator (pct updated via ref, zero re-renders) */}
        <AnimatePresence>
          {scrolled && !mobileOpen && (
            <motion.div
              key="mobile-chapter"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-emerald-300 overflow-hidden"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeChapter}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-white font-medium whitespace-nowrap"
                >
                  {activeChapter}
                </motion.span>
              </AnimatePresence>
              <span className="text-white/30">·</span>
              <span ref={pctRef} className="tabular-nums text-emerald-300/90">
                0%
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={isSubPage ? `/${item.href}` : item.href}
              onClick={(e) => {
                if (isSubPage && onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(item.href);
                }
              }}
              className="text-[14px] font-medium text-stone-300 hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-lg cta-gradient text-white text-[13px] font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Build
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-emerald-400/15 bg-[#040907]/96 px-5 pt-2 pb-6 space-y-1 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={isSubPage ? `/${item.href}` : item.href}
              onClick={(e) => {
                setMobileOpen(false);
                if (isSubPage && onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(item.href);
                }
              }}
              className="flex items-center h-12 text-[16px] font-medium text-stone-200 hover:text-emerald-300 border-b border-white/10"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-4 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="w-full h-12 rounded-lg cta-gradient text-white text-[15px] font-medium cursor-pointer"
            >
              Book a Build
            </button>
            <div className="flex items-center justify-between pt-1 text-[13px] text-stone-300">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-[12.5px] text-emerald-300"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-stone-200"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
