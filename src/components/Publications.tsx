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
      className="bg-[#FFFFFF] border-b border-[#E8E5DD] py-16 lg:py-24 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            {/* Left Monograph Plate: 409 Research Publications */}
            <div className="lg:col-span-5 rounded-[8px] bg-[#1E3A2F] border border-[#14271F] text-[#F8F7F2] p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-[#C8A464] mb-6">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Academic Bibliography</span>
                </div>

                <p className="font-serif font-medium text-6xl sm:text-7xl lg:text-[5.5rem] tracking-tight text-white leading-none">
                  <AnimatedCounter target={TOTAL_PUBLICATIONS_COUNT} />
                </p>

                <p className="mt-4 font-mono text-xs sm:text-sm tracking-[0.2em] uppercase text-[#C8A464]">
                  {TOTAL_PUBLICATIONS_COUNT} Research Publications
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 text-sm text-[#E8E5DD]/85 leading-relaxed">
                Peer-reviewed scientific contributions authored by Prof. S. Selvasekarapandian and collaborating scholars at Materials Research Center, Coimbatore.
              </div>
            </div>

            {/* Right Editorial Profile */}
            <div className="lg:col-span-7 rounded-[8px] bg-[#F8F7F2]/50 border border-[#E8E5DD] p-8 sm:p-11 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
                  Scholarly Output
                </p>
                <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl leading-tight mb-4">
                  Research Publications
                </h2>
                <p className="text-base text-[#77746D] leading-relaxed max-w-[58ch] mb-8">
                  Spanning 36 years of research in solid-state ionics, functional polymers, radiation physics, crystal growth, and clean energy storage systems.
                </p>

                <div className="border-t border-[#E8E5DD] pt-6">
                  <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#77746D] mb-4">
                    Fields Covered Across Publications
                  </p>
                  <div className="divide-y divide-[#E8E5DD] border-y border-[#E8E5DD]">
                    {FOUNDER_PROFILE.fieldsOfResearch.map((domain, index) => (
                      <div
                        key={domain}
                        className="py-3 flex items-center justify-between gap-4 text-sm"
                      >
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-xs text-[#A88954] tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-medium text-[#252525]">{domain}</span>
                        </div>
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
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] text-sm font-medium text-[#F8F7F2] bg-[#1E3A2F] hover:bg-[#14271F] transition-colors cursor-pointer"
                  >
                    <span>View Publications Page</span>
                    <ArrowRight className="w-4 h-4 text-[#C8A464]" aria-hidden="true" />
                  </button>
                )}

                {onRequestReprints && (
                  <button
                    type="button"
                    onClick={onRequestReprints}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] text-sm font-medium text-[#1E3A2F] bg-[#FFFFFF] border border-[#E8E5DD] hover:border-[#A88954] hover:text-[#A88954] transition-colors cursor-pointer"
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
