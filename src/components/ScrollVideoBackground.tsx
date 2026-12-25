import { useEffect, useRef, useState } from 'react';

const CHAPTERS = [
  { id: 'top', label: 'Identity', range: [0, 0.14] },
  { id: 'skills', label: 'Mastery', range: [0.14, 0.34] },
  { id: 'work', label: 'Work', range: [0.34, 0.6] },
  { id: 'approach', label: 'Systems', range: [0.6, 0.76] },
  { id: 'open-source', label: 'Code', range: [0.76, 0.88] },
  { id: 'connect', label: 'Connect', range: [0.88, 1.01] },
];

const MOBILE_VIDEO_FPS = 15;

export default function ScrollVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [activeChapter, setActiveChapter] = useState<string>('top');
  const [videoReady, setVideoReady] = useState(false);

  // Switch cleanly between portrait all-intra mobile video and landscape desktop video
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

  // Unified scroll-synced live <video> engine (mobile-tuned for All-Intra baseline + desktop 60fps)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure stubborn mobile WebViews (Instagram, Android WebView, older iOS) stay strictly inline
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('x5-playsinline', 'true');
    video.setAttribute('x5-video-player-type', 'h5-page');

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
    let seekStartedAt = 0;
    let lastWindowWidth = window.innerWidth;
    let lastScrollHeight = document.documentElement.scrollHeight;
    let maxScrollCache = Math.max(1, lastScrollHeight - window.innerHeight);

    const minSeekIntervalMs = isMobile ? 42 : 14;
    const seekDeadbandSec = isMobile ? 1 / MOBILE_VIDEO_FPS - 0.015 : 0.016;
    const dampingFast = isMobile ? 0.28 : 0.24;
    const dampingBase = isMobile ? 0.22 : 0.18;
    const seekWatchdogMs = 260;

    const recomputeMaxScroll = (force = false) => {
      const nextHeight = document.documentElement.scrollHeight;
      const nextWidth = window.innerWidth;
      // Ignore small height jitter caused by mobile address bar hide/show while scrolling
      if (
        !force &&
        isMobile &&
        nextWidth === lastWindowWidth &&
        Math.abs(nextHeight - lastScrollHeight) < 120
      ) {
        return;
      }
      lastWindowWidth = nextWidth;
      lastScrollHeight = nextHeight;
      maxScrollCache = Math.max(1, nextHeight - window.innerHeight);
    };

    const getScrollProgress = () =>
      Math.min(1, Math.max(0, window.scrollY / maxScrollCache));

    const mapScrollToVideo = (s: number) => {
      const clamped = Math.min(1, Math.max(0, s));
      const fastOpen = 1 - Math.pow(1 - clamped, 3.0);
      return 0.52 * fastOpen + 0.48 * clamped;
    };

    const computeDesiredTime = (mappedProgress: number) => {
      const maxTime = Math.max(0, duration - 0.04);
      const raw = Math.min(maxTime, Math.max(0, mappedProgress * duration));
      if (!isMobile) return raw;
      // Snap mobile seeks onto exact 15fps All-Intra I-frame boundaries for instant hardware decode
      const snapped = Math.round(raw * MOBILE_VIDEO_FPS) / MOBILE_VIDEO_FPS;
      return Math.min(maxTime, Math.max(0, snapped));
    };

    const markReady = () => {
      if (!destroyed) setVideoReady(true);
    };

    const updateLightweightUi = (p: number) => {
      const isEdge = p < 0.14 || p > 0.88;
      if (scrimRef.current && isEdge !== lastScrimMode) {
        lastScrimMode = isEdge;
        if (isMobile) {
          scrimRef.current.style.background = isEdge
            ? 'radial-gradient(ellipse at center, rgba(4,9,7,0.24) 0%, rgba(4,9,7,0.72) 100%)'
            : 'radial-gradient(ellipse at center, rgba(4,9,7,0.42) 0%, rgba(4,9,7,0.78) 100%)';
        } else {
          scrimRef.current.style.background = isEdge
            ? 'radial-gradient(ellipse at center, rgba(4,9,7,0.22) 0%, rgba(4,9,7,0.68) 100%)'
            : 'radial-gradient(ellipse at center, rgba(4,9,7,0.46) 0%, rgba(4,9,7,0.78) 100%)';
        }
      }

      if (isMobile) return;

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

    const performSeek = (desiredTime: number, now: number) => {
      lastSeekMs = now;
      seekStartedAt = now;
      try {
        video.currentTime = desiredTime;
      } catch {
        // Ignore seek race errors during rapid source swap
      }
    };

    const step = (now: number) => {
      if (destroyed) {
        isRunning = false;
        return;
      }

      const diff = targetProgress - currentProgress;
      const damping = targetProgress < 0.22 ? dampingFast : dampingBase;
      const settled = Math.abs(diff) <= 0.0008;

      currentProgress = settled ? targetProgress : currentProgress + diff * damping;
      const mappedVideoProgress = mapScrollToVideo(currentProgress);

      const decoderFree = !video.seeking || now - seekStartedAt > seekWatchdogMs;

      if (
        video.readyState >= 1 &&
        decoderFree &&
        Number.isFinite(duration) &&
        now - lastSeekMs >= minSeekIntervalMs
      ) {
        const desiredTime = computeDesiredTime(mappedVideoProgress);
        if (Math.abs(video.currentTime - desiredTime) >= seekDeadbandSec) {
          performSeek(desiredTime, now);
        }
      }

      updateLightweightUi(currentProgress);

      // Keep RAF alive only while settling or while decoder finishes current seek
      const stillSeeking = video.seeking && now - seekStartedAt <= seekWatchdogMs;
      if (!settled || stillSeeking) {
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
      recomputeMaxScroll(false);
      syncTarget();
    };

    const handleOrientationChange = () => {
      recomputeMaxScroll(true);
      syncTarget();
    };

    // Real user gesture unlocks iOS/Android hardware decoder once so subsequent scrubs paint smoothly
    const unlockDecoder = () => {
      if (unlocked || !video) return;
      unlocked = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (destroyed) return;
            video.pause();
            if (Number.isFinite(video.duration) && video.duration > 0) {
              duration = video.duration;
            }
            const desired = computeDesiredTime(mapScrollToVideo(targetProgress));
            if (Number.isFinite(desired) && Math.abs(video.currentTime - desired) > 0.02) {
              performSeek(desired, performance.now());
            }
            markReady();
            wakeLoop();
          })
          .catch(() => {
            // Allow retry on next touch/pointer if first attempt was blocked
            unlocked = false;
          });
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
      }
      recomputeMaxScroll(true);
      const p = getScrollProgress();
      targetProgress = p;
      currentProgress = p;
      const desired = computeDesiredTime(mapScrollToVideo(p));
      if (Number.isFinite(desired) && desired > 0.01) {
        performSeek(desired, performance.now());
      }
      updateLightweightUi(p);
      if (video.readyState >= 2) markReady();
    };

    const handleReadyEvent = () => {
      markReady();
      wakeLoop();
    };

    const handleSeeked = () => {
      seekStartedAt = 0;
      markReady();
      if (Math.abs(targetProgress - currentProgress) > 0.0008) {
        wakeLoop();
      }
    };

    recomputeMaxScroll(true);
    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    updateLightweightUi(currentProgress);

    if (video.readyState >= 1) handleLoadedMetadata();
    if (video.readyState >= 2) markReady();

    // Flip ready the instant the very first video frame actually hits the compositor
    type VideoWithRVFC = HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
    };
    const vWithRvfc = video as VideoWithRVFC;
    if (typeof vWithRvfc.requestVideoFrameCallback === 'function') {
      vWithRvfc.requestVideoFrameCallback(() => {
        markReady();
      });
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleReadyEvent);
    video.addEventListener('canplay', handleReadyEvent);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', syncTarget, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleOrientationChange, { passive: true });
    window.addEventListener('touchstart', unlockDecoder, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockDecoder, { passive: true, once: true });

    const resizeObserver = new ResizeObserver(() => {
      recomputeMaxScroll(false);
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
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.removeEventListener('touchstart', unlockDecoder);
      window.removeEventListener('pointerdown', unlockDecoder);
    };
  }, [isMobile]);

  const videoSrc = isMobile ? '/videos/mobile-scroll.mp4' : '/videos/desktop-scroll.mp4';
  const posterSrc = isMobile ? '/videos/mobile-poster.jpg' : '/videos/desktop-poster.jpg';

  return (
    <>
      {/* Fixed full-screen backdrop locked to 100lvh so mobile URL-bar collapse never resizes the video layer */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 w-full h-[100lvh] min-h-screen z-0 overflow-hidden bg-[#040907] pointer-events-none select-none gpu-box"
      >
        <img
          src={posterSrc}
          alt=""
          loading="eager"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${
            videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          className={`absolute inset-0 w-full h-full object-cover object-center gpu-box transition-opacity duration-300 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Dynamic atmospheric scrim updated directly via ref for zero React re-renders */}
        <div
          ref={scrimRef}
          className="absolute inset-0"
          style={{
            background: isMobile
              ? 'radial-gradient(ellipse at center, rgba(4,9,7,0.24) 0%, rgba(4,9,7,0.72) 100%)'
              : 'radial-gradient(ellipse at center, rgba(4,9,7,0.22) 0%, rgba(4,9,7,0.68) 100%)',
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#040907]/52 via-transparent to-[#040907]/76" />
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
