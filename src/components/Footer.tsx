import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { LEGAL_NAV_LIST } from '../data/legalData';
import { AUTHORITY_NETWORK, PROFILE } from '../data/portfolioData';
import { KineticEntry } from './MotionPrimitives';

interface FooterProps {
  onOpenContact: (presetTopic?: string) => void;
  onNavigate?: (path: string) => void;
}

export default function Footer({ onOpenContact, onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <footer className="relative bg-gradient-to-t from-[#040907]/85 via-[#040907]/35 to-transparent border-t border-emerald-400/20 text-white overflow-x-clip video-text-shadow">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-16 pb-28 sm:pt-20 md:pt-24 md:pb-12 space-y-10">
        <KineticEntry direction="up" distance={50} className="pb-10 border-b border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                START A CONVERSATION
              </p>
              <h2 className="font-display font-semibold text-[1.95rem] sm:text-[2.6rem] md:text-[3rem] leading-[1.08] tracking-[-0.03em] text-white text-balance">
                Have a <span className="text-emerald-gradient">high-stakes build</span> on the
                roadmap?
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-stone-100 max-w-xl">
                Reach out directly for custom EdTech platforms, AI automation &amp; agent systems,
                full-stack web products, or computer vision builds across India and remote teams.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row sm:flex-wrap lg:justify-end sm:items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="cta-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 sm:h-11 px-5 rounded-lg text-white text-[14px] font-medium transition-all whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                Email {PROFILE.email}
              </a>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 h-12 sm:h-11 px-5 rounded-lg bg-white text-[#040907] text-[14px] font-medium hover:bg-stone-200 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Send a Brief
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-1.5 h-12 sm:h-11 px-4 rounded-lg border border-white/25 bg-black/48 md:bg-black/25 md:backdrop-blur-sm text-stone-100 text-[13px] font-medium hover:border-white/50 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </KineticEntry>

        <KineticEntry direction="left" distance={44} className="pb-8 border-b border-white/15">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-300 mb-4">
            Live Production Network · 7 Active Domains
          </p>
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {AUTHORITY_NETWORK.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] text-stone-100 hover:text-emerald-300 transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-stone-300">{item.role}</span>
                <ArrowUpRight className="w-3 h-3 text-emerald-300/80" />
              </a>
            ))}
          </div>
        </KineticEntry>

        <div className="flex flex-col gap-5 text-[13px] text-stone-300">
          {/* Legal & Compliance Navigation Row */}
          <nav
            aria-label="Legal policies"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]"
          >
            {LEGAL_NAV_LIST.map((item) => (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate(item.slug);
                }}
                className="text-stone-300 hover:text-emerald-300 transition-colors"
              >
                {item.shortLabel}
              </a>
            ))}
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
            <p>© 2026 {PROFILE.name} · Engineered in Bilaspur, Chhattisgarh, India</p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={PROFILE.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Developer Bilaspur
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-[12.5px] hover:text-white transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
