import { ArrowLeft, Mail, Shield } from 'lucide-react';
import { LEGAL_NAV_LIST, LegalPageDoc } from '../data/legalData';
import { PROFILE } from '../data/portfolioData';

interface LegalPageProps {
  doc: LegalPageDoc;
  onNavigate: (path: string) => void;
}

export default function LegalPage({ doc, onNavigate }: LegalPageProps) {
  return (
    <main className="relative z-10 min-h-screen pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10">
        {/* Top back navigation */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-emerald-300 hover:text-teal-200 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {PROFILE.name} Portfolio
        </a>

        {/* Document Header */}
        <header className="pb-8 border-b border-emerald-400/20 video-text-shadow">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-emerald-300 inline-flex items-center gap-2">
            <Shield className="w-3.5 h-3.5" />
            {doc.kicker}
          </p>
          <h1 className="mt-3 font-display font-semibold text-[2.1rem] sm:text-[2.8rem] leading-[1.08] tracking-[-0.03em] text-white">
            {doc.title}
          </h1>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-stone-200 max-w-2xl">
            {doc.summary}
          </p>
          <p className="mt-4 font-mono text-[11.5px] text-stone-400">
            Last updated: {doc.lastUpdated} · Owner: {PROFILE.name} · Bilaspur, Chhattisgarh, India
          </p>
        </header>

        {/* Cross-links between all 5 legal documents */}
        <nav
          aria-label="Legal documents"
          className="py-5 border-b border-white/10 flex flex-wrap gap-2"
        >
          {LEGAL_NAV_LIST.map((item) => {
            const active = item.slug === doc.slug;
            return (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.slug);
                }}
                className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors border ${
                  active
                    ? 'border-emerald-400/60 bg-emerald-500/18 text-emerald-200'
                    : 'border-white/12 bg-white/[0.04] text-stone-300 hover:text-white hover:border-white/25'
                }`}
              >
                {item.shortLabel}
              </a>
            );
          })}
        </nav>

        {/* Policy Body */}
        <div className="py-10 space-y-10 video-text-shadow">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display font-semibold text-[1.35rem] sm:text-[1.5rem] tracking-[-0.02em] text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.72] text-stone-200"
                >
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pt-1 pl-1">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-stone-200"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Contact Verification Boxless Footer Callout */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 video-text-shadow">
          <div className="space-y-1">
            <p className="font-display font-semibold text-[1.1rem] text-white">
              Need clarification?
            </p>
            <p className="text-[13.5px] text-stone-300">
              {PROFILE.name} · Developer Bilaspur · Bilaspur, Chhattisgarh, India
            </p>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="cta-gradient inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white text-[13.5px] font-medium whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" />
            {PROFILE.email}
          </a>
        </div>
      </div>
    </main>
  );
}
