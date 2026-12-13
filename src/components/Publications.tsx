import { ArrowRight, BookOpen, FlaskConical } from 'lucide-react';
import { TOTAL_PUBLICATIONS_COUNT } from '../data/publications';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';

interface PublicationsProps {
  compact?: boolean;
  onViewAll?: () => void;
  onRequestReprints?: () => void;
}

export function Publications({
  compact = false,
  onViewAll,
  onRequestReprints,
}: PublicationsProps) {
  return (
    <section
      id="publications"
      className="bg-[#04142B] text-white border-b border-white/10 py-16 lg:py-24 scroll-mt-[72px] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(14,165,233,0.16),transparent_55%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scientific-grid-dark opacity-60 pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Prominent 409 Monograph Plate */}
            <div className="lg:col-span-5 mrc-glass-card p-8 sm:p-11 flex flex-col justify-between border-t-2 border-t-[#38BDF8]">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-[#38BDF8] mb-5">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Institutional Publication Record</span>
                </div>

                <p className="font-mono text-6xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-tight text-white leading-none">
                  <AnimatedCounter target={TOTAL_PUBLICATIONS_COUNT} />
                </p>

                <p className="mt-4 font-mono text-sm sm:text-base tracking-[0.2em] uppercase text-[#22D3EE] font-semibold">
                  {TOTAL_PUBLICATIONS_COUNT} RESEARCH PUBLICATIONS
                </p>

                <p className="mt-5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  Peer-reviewed scientific articles authored by Prof. S. Selvasekarapandian and collaborating research scholars across international solid-state physics, electrochemistry, and materials science journals.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12 flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                <span>MRC · COIMBATORE</span>
                <span className="text-[#38BDF8]">PEER-REVIEWED OUTPUT</span>
              </div>
            </div>

            {/* Right Journal-Inspired Editorial Overview & Research Domains */}
            <div className="lg:col-span-7 mrc-glass-card p-8 sm:p-11 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#38BDF8] mb-2">
                  Scientific Contributions &amp; Research Domains
                </p>
                <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl leading-tight mb-4">
                  Advancing Literature in Solid-State Ionics &amp; Applied Physics
                </h2>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed mb-7">
                  Spanning 36 years of continuous experimental investigation, MRC’s published scholarship advances fundamental understanding of ion-conducting polymers, solid electrolytes, biosensors, luminescent materials, and clean energy storage architectures.
                </p>

                <div className="border-t border-white/12 pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FlaskConical
                      className="w-4 h-4 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#93C5FD]">
                      Core Publication Domains
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FOUNDER_PROFILE.fieldsOfResearch.map((domain, index) => (
                      <div
                        key={domain}
                        className="px-4 py-3 bg-[#031024]/75 border border-white/12 flex items-center gap-3"
                      >
                        <span className="font-mono text-xs text-[#38BDF8] tabular-nums">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[#E2E8F0]">
                          {domain}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-4">
                {compact && onViewAll && (
                  <button
                    type="button"
                    onClick={onViewAll}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#031024] bg-white hover:bg-[#EAF6FF] transition-colors cursor-pointer"
                  >
                    <span>Explore Publications Overview</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                {onRequestReprints && (
                  <button
                    type="button"
                    onClick={onRequestReprints}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0A66C2]/30 border border-[#38BDF8]/40 hover:bg-[#0A66C2] transition-colors cursor-pointer"
                  >
                    <span>Request Reprints &amp; Collaboration</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
