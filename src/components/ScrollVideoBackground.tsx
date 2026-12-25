import { useEffect, useRef, useState } from 'react';

const CHAPTERS = [
  { id: 'top', label: 'Identity', range: [0, 0.14] },
  { id: 'skills', label: 'Mastery', range: [0.14, 0.34] },
  { id: 'work', label: 'Work', range: [0.34, 0.6] },
  { id: 'approach', label: 'Systems', range: [0.6, 0.76] },
  { id: 'open-source', label: 'Code', range: [0.76, 0.88] },
  { id: 'connect', label: 'Connect', range: [0.88, 1.01] },
];

export default function ScrollVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [activeChapter, setActiveChapter] = useState<string>('top');
  const [videoReady, setVideoReady] = useState(false);

  // Detect mobile (< 768px) cleanly
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => {
      setIsMobile((prev) => {
        if (prev !== mq.matches) {
          setVideoReady(false);
        }
        return mq.matches;
      });
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Mobile (< 768px): ZERO video decoder load — silky GPU-only subtle parallax zoom on the 20 KB poster
  // Saves 2.3 MB download, kills hardware decoder stalls, and locks mobile scrolling at 60–120fps.
  useEffect(() => {
    if (!isMobile) return;
    const img = posterRef.current;
    if (!img) return;

    let rafId = 0;
    let ticking = false;

    const applyMobileParallax = () => {
      ticking = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const scale = 1.02 + p * 0.1;
      const shiftY = -p * 28;
      img.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(applyMobileParallax);
    };

    applyMobileParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile]);

  // Desktop (>= 768px): Full interactive scroll-synced laptop opening video sequence
  useEffect(() => {
    if (isMobile) return;
    const video = videoRef.current;
    if (!video) return;

    let duration = 15;
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let isRunning = false;
    let unlocked = false;
    let destroyed = false;
    let lastChapter = 'top';
    let lastPct = -1;
    let lastScrimMode: boolean | null = null;
    let lastSeekMs = 0;
    let maxScrollCache = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const recomputeMaxScroll = () => {
      maxScrollCache = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const getScrollProgress = () =>
      Math.min(1, Math.max(0, window.scrollY / maxScrollCache));

    const mapScrollToVideo = (s: number) => {
      const clamped = Math.min(1, Math.max(0, s));
      const fastOpen = 1 - Math.pow(1 - clamped, 3.0);
      return 0.52 * fastOpen + 0.48 * clamped;
    };

    const markReady = () => {
      if (!destroyed) setVideoReady(true);
    };

    const updateLightweightUi = (p: number) => {
      const isEdge = p < 0.14 || p > 0.88;
      if (scrimRef.current && isEdge !== lastScrimMode) {
        lastScrimMode = isEdge;
        scrimRef.current.style.background = isEdge
          ? 'radial-gradient(ellipse at center, rgba(4,9,7,0.22) 0%, rgba(4,9,7,0.68) 100%)'
          : 'radial-gradient(ellipse at center, rgba(4,9,7,0.46) 0%, rgba(4,9,7,0.78) 100%)';
      }

      const pct = Math.round(p * 100);
      if (pctRef.current && pct !== lastPct) {
        lastPct = pct;
        pctRef.current.textContent = `${pct}%`;
      }

      const ch = CHAPTERS.find((c) => p >= c.range[0] && p < c.range[1])?.id ?? 'top';
      if (ch !== lastChapter) {
        lastChapter = ch;
        setActiveChapter(ch);
      }
    };

    const step = (now: number) => {
      if (destroyed) {
        isRunning = false;
        return;
      }

      const diff = targetProgress - currentProgress;
      const damping = targetProgress < 0.22 ? 0.24 : 0.18;
      const settled = Math.abs(diff) <= 0.0005;

      currentProgress = settled ? targetProgress : currentProgress + diff * damping;
      const mappedVideoProgress = mapScrollToVideo(currentProgress);

      if (
        video.readyState >= 1 &&
        !video.seeking &&
        Number.isFinite(duration) &&
        now - lastSeekMs >= 14
      ) {
        const desiredTime = Math.min(
          Math.max(0, duration - 0.04),
          Math.max(0, mappedVideoProgress * duration)
        );
        if (Math.abs(video.currentTime - desiredTime) > 0.016) {
          lastSeekMs = now;
          try {
            video.currentTime = desiredTime;
          } catch {
            // Ignore seek race errors during rapid source swap
          }
        }
      }

      updateLightweightUi(currentProgress);

      if (!settled || video.seeking) {
        rafId = requestAnimationFrame(step);
      } else {
        isRunning = false;
      }
    };

    const wakeLoop = () => {
      if (destroyed || isRunning) return;
      isRunning = true;
      rafId = requestAnimationFrame(step);
    };

    const syncTarget = () => {
      targetProgress = getScrollProgress();
      wakeLoop();
    };

    const handleResize = () => {
      recomputeMaxScroll();
      syncTarget();
    };

    const unlockDecoder = () => {
      if (unlocked || !video) return;
      unlocked = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!destroyed) {
              video.pause();
              const desired = mapScrollToVideo(targetProgress) * (video.duration || duration);
              if (Number.isFinite(desired)) {
                try {
                  video.currentTime = desired;
                } catch {
                  // Ignore early seek error
                }
              }
              markReady();
              wakeLoop();
            }
          })
          .catch(() => {
            // Ignore autoplay restriction silently
          });
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
      }
      recomputeMaxScroll();
      const p = getScrollProgress();
      targetProgress = p;
      currentProgress = p;
      try {
        video.currentTime = mapScrollToVideo(p) * duration;
      } catch {
        // Ignore seek error before ready
      }
      updateLightweightUi(p);
      if (video.readyState >= 2) markReady();
    };

    const handleReadyEvent = () => {
      markReady();
      wakeLoop();
    };

    const handleSeeked = () => {
      if (Math.abs(targetProgress - currentProgress) > 0.0005) {
        wakeLoop();
      }
    };

    recomputeMaxScroll();
    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    updateLightweightUi(currentProgress);

    if (video.readyState >= 1) handleLoadedMetadata();
    if (video.readyState >= 2) markReady();

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleReadyEvent);
    video.addEventListener('canplay', handleReadyEvent);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', syncTarget, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointerdown', unlockDecoder, { passive: true, once: true });
    window.addEventListener('scroll', unlockDecoder, { passive: true, once: true });

    const resizeObserver = new ResizeObserver(() => {
      recomputeMaxScroll();
      syncTarget();
    });
    resizeObserver.observe(document.body);

    return () => {
      destroyed = true;
      isRunning = false;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleReadyEvent);
      video.removeEventListener('canplay', handleReadyEvent);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('scroll', syncTarget);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerdown', unlockDecoder);
      window.removeEventListener('scroll', unlockDecoder);
    };
  }, [isMobile]);

  const posterSrc = isMobile ? '/videos/mobile-poster.jpg' : '/videos/desktop-poster.jpg';

  return (
    <>
      {/* Fixed full-screen backdrop: lightweight GPU parallax poster on mobile, scroll-synced video on desktop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 overflow-hidden bg-[#040907] pointer-events-none select-none gpu-box"
      >
        <img
          ref={posterRef}
          src={posterSrc}
          alt=""
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100 gpu-box will-change-transform"
        />

        {!isMobile && (
          <video
            ref={videoRef}
            src="/videos/desktop-scroll.mp4"
            poster="/videos/desktop-poster.jpg"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 will-change-[opacity] gpu-box ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Dynamic atmospheric scrim updated directly via ref for zero React re-renders */}
        <div
          ref={scrimRef}
          className="absolute inset-0"
          style={{
            background: isMobile
              ? 'radial-gradient(ellipse at center, rgba(4,9,7,0.34) 0%, rgba(4,9,7,0.8) 100%)'
              : 'radial-gradient(ellipse at center, rgba(4,9,7,0.22) 0%, rgba(4,9,7,0.68) 100%)',
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#040907]/55 via-transparent to-[#040907]/78" />
      </div>

      {/* Desktop right-edge chapter sync rail tied to the laptop opening sequence */}
      <nav
        aria-label="Scroll chapters"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeChapter;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-mono text-[10.5px] uppercase tracking-[0.12em] transition-all duration-200 ${
                  isActive
                    ? 'text-emerald-300 opacity-100 translate-x-0'
                    : 'text-stone-400 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2 h-2 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]'
                    : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-white/70'
                }`}
              />
            </a>
          );
        })}

        <div
          ref={pctRef}
          className="mt-2 pt-2 border-t border-white/10 font-mono text-[10px] text-emerald-300/80 tabular-nums"
        >
          0%
        </div>
      </nav>
    </>
  );
}
