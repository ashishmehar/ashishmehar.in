import { ArrowUpRight, Code2, Globe, Instagram, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE, SOCIAL_HUBS, TIMELINE } from '../data/portfolioData';
import { FloatItem, KineticEntry } from './MotionPrimitives';
import MiniatureGuide from './MiniatureGuide';
import guideConnect from '../assets/images/guide_connect.webp';

function getHubIcon(id: string) {
  if (id === 'github') return Code2;
  if (id === 'linkedin') return Linkedin;
  if (id === 'instagram') return Instagram;
  if (id === 'studio') return Terminal;
  if (id === 'email') return Mail;
  return Globe;
}

const HUB_DIRS = ['left', 'diag-left', 'diag-right', 'right'] as const;

export default function CapabilitiesAndAbout() {
  return (
    <section
      id="connect"
      className="relative py-20 md:py-28 border-t border-white/12 bg-transparent overflow-x-clip video-text-shadow"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 space-y-16">
        {/* Top Row: Open About & Shipping Ledger directly on the video */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 flex flex-col-reverse lg:flex-col gap-6">
            <KineticEntry direction="left" distance={60} className="space-y-5">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                06 · CONNECT — ABOUT &amp; PROFILES
              </p>
              <h2 className="font-display font-semibold text-[1.9rem] sm:text-[2.4rem] leading-[1.1] tracking-[-0.025em] text-white text-balance">
                Engineering <span className="text-emerald-gradient">practical AI &amp; web</span>{' '}
                products from Chhattisgarh.
              </h2>

              <div className="space-y-4 pt-1 text-[15px] sm:text-[15.5px] leading-[1.7] text-stone-100">
                <p>
                  <strong className="font-semibold text-white">Ashish Mehar</strong> is a{' '}
                  <strong className="font-semibold text-white">
                    Full-Stack &amp; AI Systems Engineer
                  </strong>{' '}
                  based in <strong className="font-medium text-white">Bilaspur, Chhattisgarh</strong>,
                  shipping end-to-end software across EdTech, AI automation, agri-tech, startups, and
                  public events. As founder of{' '}
                  <a
                    href={PROFILE.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 hover:text-teal-200 transition-colors"
                  >
                    Developer Bilaspur
                  </a>
                  , he works directly with founders, educators, and operators from architecture to
                  production launch.
                </p>

                <p>
                  His live portfolio spans{' '}
                  <strong className="font-medium text-white">The Physical Education</strong> (bilingual
                  NTA CBT + UPI unlocks),{' '}
                  <strong className="font-medium text-white">Local News Bilaspur AI</strong> (68-source
                  autonomous newsroom), <strong className="font-medium text-white">Kheti AI</strong>{' '}
                  (multimodal voice &amp; vision agri-tech), open-source AI agents, startup builds like{' '}
                  <strong className="font-medium text-white">Jungle Tak</strong>, and live computer
                  vision event portals.
                </p>

                <p>
                  Direct contact:{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-[14px] text-emerald-300 hover:underline underline-offset-4"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </p>
              </div>
            </KineticEntry>

            <div className="pt-2 flex justify-center lg:justify-start">
              <MiniatureGuide
                src={guideConnect}
                alt="Ashish Mehar waving — Connect / About Say Hi: Building something interesting or need an AI pipeline shipped? Drop me a note."
                aspect="portrait"
                direction="left"
              />
            </div>
          </div>

          <KineticEntry direction="right" delay={0.08} distance={60} className="lg:col-span-6">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-stone-300 mb-5">
              2025–2026 Shipping Ledger
            </p>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {TIMELINE.map((item, idx) => (
                <FloatItem key={item.headline} index={idx}>
                  <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline">
                    <span
                      className={`sm:col-span-3 font-mono text-[12px] font-semibold tabular-nums ${
                        idx === 0 ? 'text-amber-300' : 'text-emerald-300'
                      }`}
                    >
                      {item.period}
                    </span>
                    <div className="sm:col-span-9 space-y-1.5">
                      <h3 className="text-[15.5px] font-semibold text-white leading-snug">
                        {item.headline}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-stone-200">{item.detail}</p>
                    </div>
                  </div>
                </FloatItem>
              ))}
            </div>
          </KineticEntry>
        </div>

        {/* Bottom Row: Open Verified Profiles & Digital Ecosystem directly over the video */}
        <div className="space-y-8 pt-10 border-t border-white/15">
          <KineticEntry direction="up" distance={36}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  VERIFIED PROFILES &amp; DIGITAL ECOSYSTEM
                </p>
                <h3 className="mt-2 font-display font-semibold text-[1.6rem] sm:text-[2.1rem] leading-[1.14] tracking-[-0.025em] text-white">
                  Find my <span className="text-emerald-gradient">code, studio</span> &amp; direct
                  channels.
                </h3>
              </div>
              <p className="text-[13.5px] text-stone-200 max-w-sm">
                Every link below is an active, verified destination maintained directly by Ashish
                Mehar.
              </p>
            </div>
          </KineticEntry>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {SOCIAL_HUBS.map((hub, idx) => {
              const Icon = getHubIcon(hub.id);
              return (
                <KineticEntry
                  key={hub.id}
                  direction={HUB_DIRS[idx % HUB_DIRS.length]}
                  delay={idx * 0.05}
                  distance={50}
                  className="h-full border-t border-emerald-400/35 pt-5"
                >
                  <a
                    href={hub.url}
                    target={hub.external ? '_blank' : undefined}
                    rel={hub.external ? 'noopener noreferrer' : undefined}
                    className="group h-full flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Icon className="w-5 h-5 text-emerald-300" />
                        <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>

                      <div>
                        <p className="font-display font-semibold text-[1.2rem] text-white group-hover:text-emerald-200 transition-colors">
                          {hub.label}
                        </p>
                        <p className="font-mono text-[12px] text-amber-300 mt-0.5">{hub.handle}</p>
                      </div>

                      <p className="text-[13.5px] leading-[1.6] text-stone-200">
                        {hub.description}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-mono uppercase tracking-[0.08em] text-stone-300">
                        {hub.role}
                      </span>
                      <span className="font-medium text-emerald-300 group-hover:underline underline-offset-4">
                        {hub.cta}
                      </span>
                    </div>
                  </a>
                </KineticEntry>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
