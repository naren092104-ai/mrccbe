import { ArrowRight } from 'lucide-react';
import { FOUNDER_PROFILE, RESEARCH_AREAS } from '../data/researchAreas';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface ResearchAreasProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

export function ResearchAreas({ onNavigate }: ResearchAreasProps) {
  return (
    <section
      id="research-areas"
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-16 lg:py-24 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-14 border-b border-[#E8E5DD]">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
                Research Expertise
              </p>
              <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
                Scientific Research &amp; Fields of Specialization
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#77746D] leading-relaxed">
              Bridging foundational physics research fields with applied energy-storage and clean-hydrogen materials science.
            </p>
          </div>
        </Reveal>

        {/* Primary Physics & Materials Research Fields (1 - 5) */}
        <Reveal>
          <div className="mb-16 pb-14 border-b border-[#E8E5DD]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#77746D]">
                Core Research Fields · 01 — 05
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/research/electrochemical-impedance-spectroscopy')
                  }
                  className="text-xs font-mono uppercase tracking-[0.14em] text-[#A88954] hover:text-[#252525] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Electrochemical Impedance Spectroscopy (EIS) →
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E8E5DD]">
              {FOUNDER_PROFILE.fieldsOfResearch.map((field, idx) => (
                <div
                  key={field}
                  className="p-6 border-r border-b border-[#E8E5DD] bg-[#F8F7F2]/60 hover:bg-[#F8F7F2] transition-colors flex flex-col justify-between"
                >
                  <span className="font-mono text-xs text-[#A88954] mb-4">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif font-semibold text-base text-[#252525] leading-snug">
                    {field}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Applied Materials & Energy Research Areas (6 - 10) */}
        <div className="divide-y divide-[#E8E5DD]">
          {RESEARCH_AREAS.map((area, index) => {
            const reverseDesktop = index % 2 === 1;

            return (
              <Reveal key={area.id} delay={index * 0.04}>
                <article className="group py-12 lg:py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Authentic Visual Column */}
                  <div
                    className={`lg:col-span-5 ${
                      reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ImageReveal>
                      <div className="border border-[#E8E5DD] bg-[#F8F7F2] overflow-hidden">
                        <div className="aspect-[4/3] overflow-hidden bg-[#252525]">
                          <ScientificImage
                            src={area.image}
                            alt={area.imageAlt}
                            className={`w-full h-full object-cover ${area.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                          />
                        </div>
                      </div>
                    </ImageReveal>
                  </div>

                  {/* Editorial Typography Column */}
                  <div
                    className={`lg:col-span-7 flex flex-col justify-between ${
                      reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-mono text-xs font-medium text-[#A88954] tabular-nums">
                          {area.number} / 10
                        </span>
                        <span className="w-6 h-px bg-[#E8E5DD]" aria-hidden="true" />
                        <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#77746D]">
                          Research Area
                        </span>
                      </div>

                      <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#252525] leading-tight mb-3.5 group-hover:text-[#A88954] transition-colors">
                        {area.title}
                      </h3>

                      <p className="text-base text-[#77746D] leading-relaxed mb-6 max-w-[54ch]">
                        {area.description}
                      </p>

                      <ul className="space-y-1.5 text-sm text-[#252525]/85">
                        {area.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="text-[#84917D] font-mono text-xs mt-1">
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {onNavigate && (
                      <div className="mt-7 pt-5 border-t border-[#E8E5DD] flex flex-wrap items-center gap-6">
                        <button
                          type="button"
                          onClick={() => onNavigate(area.routePath)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#252525] hover:text-[#A88954] transition-colors cursor-pointer"
                        >
                          <span>Explore {area.title}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
