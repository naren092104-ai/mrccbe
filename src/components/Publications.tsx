import { ArrowRight, BookOpen } from 'lucide-react';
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
      className="bg-[#F4F7FA] border-b border-[#DDE5EE] py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Monograph Plate: 409 RESEARCH PUBLICATIONS */}
            <div className="lg:col-span-5 bg-[#061D35] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-editorial-grid-dark pointer-events-none"
              />
              {/* Minimal Scientific Journal-Inspired Geometric Linework */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                className="pointer-events-none absolute -right-12 -bottom-12 w-56 h-56 opacity-15"
              >
                <circle cx="120" cy="120" r="90" fill="none" stroke="#00A6C7" strokeWidth="1" />
                <circle cx="120" cy="120" r="62" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="20" y1="120" x2="220" y2="120" stroke="#FFFFFF" strokeWidth="0.8" />
                <line x1="120" y1="20" x2="120" y2="220" stroke="#FFFFFF" strokeWidth="0.8" />
              </svg>

              <div className="relative">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-[#00A6C7] mb-6">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Peer-Reviewed Scholarship</span>
                </div>

                <p className="font-serif font-bold text-6xl sm:text-7xl lg:text-[5.5rem] tracking-tight text-white leading-none">
                  <AnimatedCounter target={TOTAL_PUBLICATIONS_COUNT} />
                </p>

                <p className="mt-4 font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#00A6C7] font-semibold">
                  {TOTAL_PUBLICATIONS_COUNT} RESEARCH PUBLICATIONS
                </p>
              </div>

              <div className="relative mt-10 pt-6 border-t border-white/15 text-sm text-[#CBD5E1] leading-relaxed">
                Cumulative peer-reviewed scientific output led by Prof. S. Selvasekarapandian and research scholars at Material Research Center, Coimbatore.
              </div>
            </div>

            {/* Right Editorial Profile */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-3">
                  Institutional Bibliography
                </p>
                <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl leading-tight mb-5">
                  Research Publications
                </h2>
                <p className="text-base sm:text-[1.05rem] text-[#4A5B6E] leading-relaxed max-w-[60ch] mb-8">
                  Spanning 36 years of experimental investigation, our published scholarship contributes foundational insights across solid-state ionic transport, functional polymer electrolytes, luminescence physics, crystal growth, and clean energy storage devices.
                </p>

                <div className="border-t border-[#DDE5EE] pt-6">
                  <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#092D50] font-semibold mb-4">
                    Primary Research Domains Represented
                  </p>
                  <div className="divide-y divide-[#DDE5EE] border-y border-[#DDE5EE]">
                    {FOUNDER_PROFILE.fieldsOfResearch.map((domain, index) => (
                      <div
                        key={domain}
                        className="py-3 flex items-center justify-between gap-4 text-sm"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-xs text-[#1477B8] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-medium text-[#061D35]">{domain}</span>
                        </div>
                        <span className="hidden sm:inline font-mono text-[11px] text-[#4A5B6E]">
                          MRC ARCHIVE
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {compact && onViewAll && (
                  <button
                    type="button"
                    onClick={onViewAll}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors cursor-pointer"
                  >
                    <span>Explore Publications Profile</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                {onRequestReprints && (
                  <button
                    type="button"
                    onClick={onRequestReprints}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#092D50] bg-white border border-[#092D50] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
                  >
                    <span>Request Reprints or Collaboration</span>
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
