/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MobileActionBar from './components/MobileActionBar';
import { KineticTicker, ScrollProgressBar } from './components/MotionPrimitives';
import ScrollVideoBackground from './components/ScrollVideoBackground';
import { LEGAL_PAGES } from './data/legalData';
import { CASE_STUDIES, MARQUEE_ITEMS } from './data/portfolioData';

declare global {
  interface Window {
    __markAppReady?: () => void;
    __splashRevealed?: boolean;
    __splashDone?: boolean;
  }
}

// Lazy-load below-the-fold sections, modals, and legal pages for instant first paint
const ClientFitSection = lazy(() => import('./components/ClientFitSection'));
const SystemsShowcase = lazy(() => import('./components/SystemsShowcase'));
const ArchitectureSection = lazy(() => import('./components/ArchitectureSection'));
const OpenSourceSection = lazy(() => import('./components/OpenSourceSection'));
const CapabilitiesAndAbout = lazy(() => import('./components/CapabilitiesAndAbout'));
const Footer = lazy(() => import('./components/Footer'));
const LegalPage = lazy(() => import('./components/LegalPage'));
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal'));
const ContactModal = lazy(() => import('./components/ContactModal'));

const DEFAULT_TITLE = 'Ashish Mehar — Full-Stack & AI Systems Engineer | Bilaspur, India';
const DEFAULT_DESCRIPTION =
  'Ashish Mehar is a Full-Stack & AI Systems Engineer in Bilaspur, Chhattisgarh and Founder of Developer Bilaspur. Builder of The Physical Education CBT, Local News Bilaspur AI, Kheti AI, and Swadeshi Mela Raipur Face Recognition.';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

function readWorkSlugFromHash(): string | null {
  const match = window.location.hash.match(/^#\/work\/([a-z0-9-]+)$/i);
  if (match && CASE_STUDIES[match[1]]) {
    return match[1];
  }
  return null;
}

function updateDocumentMeta(title: string, description: string, canonicalUrl: string) {
  document.title = title;

  let descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', description);
  }

  let canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', canonicalUrl);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeCaseStudySlug, setActiveCaseStudySlug] = useState<string | null>(() =>
    readWorkSlugFromHash()
  );
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);

  const activeLegalDoc = LEGAL_PAGES[pathname] ?? null;

  // Sync hero entrance with the 0ms HTML/CSS #instant-splash curtain (instant on legal routes)
  const [introReady, setIntroReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return Boolean(
      LEGAL_PAGES[normalizePath(window.location.pathname)] ||
        window.__splashRevealed ||
        window.__splashDone
    );
  });

  useEffect(() => {
    const onReveal = () => setIntroReady(true);
    window.addEventListener('splash:reveal', onReveal);
    // Tell #instant-splash React has mounted cleanly behind the shutters
    window.__markAppReady?.();
    if (window.__splashRevealed || window.__splashDone || activeLegalDoc) {
      setIntroReady(true);
    }
    return () => {
      window.removeEventListener('splash:reveal', onReveal);
    };
  }, [activeLegalDoc]);

  // Sync dynamic SEO tags whenever route changes
  useEffect(() => {
    if (activeLegalDoc) {
      updateDocumentMeta(
        activeLegalDoc.seoTitle,
        activeLegalDoc.seoDescription,
        `https://ashishmehar.in${activeLegalDoc.slug}`
      );
    } else {
      updateDocumentMeta(DEFAULT_TITLE, DEFAULT_DESCRIPTION, 'https://ashishmehar.in/');
    }
  }, [activeLegalDoc]);

  useEffect(() => {
    const syncFromHistory = () => {
      setPathname(normalizePath(window.location.pathname));
      setActiveCaseStudySlug(readWorkSlugFromHash());
    };
    window.addEventListener('hashchange', syncFromHistory);
    window.addEventListener('popstate', syncFromHistory);
    return () => {
      window.removeEventListener('hashchange', syncFromHistory);
      window.removeEventListener('popstate', syncFromHistory);
    };
  }, []);

  const handleNavigate = (path: string) => {
    const next = normalizePath(path);
    if (next === pathname && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState(null, '', next);
    setPathname(next);
    setActiveCaseStudySlug(null);
    setIntroReady(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenCaseStudy = (slug: string) => {
    if (!CASE_STUDIES[slug]) return;
    setActiveCaseStudySlug(slug);
    if (window.location.hash !== `#/work/${slug}`) {
      window.history.pushState(null, '', `#/work/${slug}`);
    }
  };

  const handleCloseCaseStudy = () => {
    setActiveCaseStudySlug(null);
    if (window.location.hash.startsWith('#/work/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleOpenContact = (presetTopic?: string) => {
    setContactTopic(presetTopic);
    setContactOpen(true);
  };

  const activeStudy = activeCaseStudySlug ? CASE_STUDIES[activeCaseStudySlug] ?? null : null;

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen bg-[#040907] text-slate-50">
        {/* Scroll-synchronized desktop/mobile laptop background video */}
        <ScrollVideoBackground />

        <div className="relative z-10">
          <ScrollProgressBar />
          <Header
            onOpenContact={handleOpenContact}
            isSubPage={Boolean(activeLegalDoc)}
            onNavigateHome={(hash) => {
              handleNavigate('/');
              if (hash) {
                window.setTimeout(() => {
                  const target = document.querySelector(hash);
                  target?.scrollIntoView({ behavior: 'smooth' });
                }, 120);
              }
            }}
          />

          {activeLegalDoc ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <LegalPage doc={activeLegalDoc} onNavigate={handleNavigate} />
            </Suspense>
          ) : (
            <main>
              <HeroSection
                onOpenContact={handleOpenContact}
                onOpenCaseStudy={handleOpenCaseStudy}
                introReady={introReady}
              />
              <KineticTicker items={MARQUEE_ITEMS} />
              <Suspense fallback={null}>
                <ClientFitSection
                  onOpenContact={handleOpenContact}
                  onOpenCaseStudy={handleOpenCaseStudy}
                />
                <SystemsShowcase onOpenCaseStudy={handleOpenCaseStudy} />
                <ArchitectureSection />
                <OpenSourceSection />
                <CapabilitiesAndAbout />
              </Suspense>
            </main>
          )}

          <Suspense fallback={null}>
            <Footer onOpenContact={handleOpenContact} onNavigate={handleNavigate} />
          </Suspense>
          {!activeLegalDoc && <MobileActionBar onOpenContact={handleOpenContact} />}
        </div>

        {activeStudy && (
          <Suspense fallback={null}>
            <CaseStudyModal
              study={activeStudy}
              onClose={handleCloseCaseStudy}
              onOpenContact={handleOpenContact}
            />
          </Suspense>
        )}

        {contactOpen && (
          <Suspense fallback={null}>
            <ContactModal
              open={contactOpen}
              presetTopic={contactTopic}
              onClose={() => setContactOpen(false)}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}
