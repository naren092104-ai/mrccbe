import { ArrowRight, Atom, FlaskConical, Layers, Leaf, Zap } from 'lucide-react';
import { FOUNDER_PROFILE, RESEARCH_AREAS } from '../data/researchAreas';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface ResearchAreasProps {
  compact?: boolean;
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

const AREA_ICONS = {
  'solid-state-electrolytes': Atom,
  'advanced-battery-technologies': Zap,
  'supercapacitors-pseudocapacitors': Layers,
  'functional-polymers-nanocomposites': FlaskConical,
  'fuel-cells-clean-hydrogen': Leaf,
} as const;

export function ResearchAreas({ compact = false, onNavigate }: ResearchAreasProps) {
  return (
    <section
      id="research-areas"
      className="bg-[#FFFFFF] border-b border-[#E8E5DD] py-14 lg:py-20 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-8 mb-9 border-b border-[#E8E5DD]">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-6 h-px bg-[#A88954]" aria-hidden="true" />
                <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#A88954]">
                  Research
                </p>
              </div>
              <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1]">
                Research at MRC
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#E8E5DD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-[#77746D] leading-relaxed max-w-[46ch]">
                Focused research in functional materials, energy systems and advanced material technologies for real-world applications.
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/research/electrochemical-impedance-spectroscopy')
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#1E3A2F] hover:text-[#A88954] transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                >
                  <span>EIS Spectroscopy</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* 5-Column Visual Dark-Forest Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {RESEARCH_AREAS.map((area, index) => {
            const Icon =
              AREA_ICONS[area.id as keyof typeof AREA_ICONS] ?? FlaskConical;

            return (
              <Reveal key={area.id} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => onNavigate?.(area.routePath)}
                  className="group w-full h-full text-left rounded-[8px] overflow-hidden border border-[#1E3A2F]/20 hover:border-[#A88954] bg-[#1E3A2F] shadow-[0_6px_18px_rgba(30,58,47,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col cursor-pointer"
                >
                  {/* Top Authentic MRC Photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14271F]">
                    <ScientificImage
                      src={area.image}
                      alt={area.imageAlt}
                      className={`w-full h-full object-cover ${area.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1E3A2F] via-[#1E3A2F]/20 to-transparent"
                    />
                  </div>

                  {/* Bottom Forest Charcoal Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#1E3A2F] to-[#152921] text-[#F8F7F2]">
                    <div>
                      <div className="flex items-start gap-2.5">
                        <Icon
                          className="w-5 h-5 text-[#C8A464] shrink-0 mt-0.5 stroke-[1.75]"
                          aria-hidden="true"
                        />
                        <h3 className="font-serif font-semibold text-base leading-snug text-[#FFFFFF] group-hover:text-[#E7CFA0] transition-colors">
                          {area.title}
                        </h3>
                      </div>

                      <div
                        className="w-full h-px bg-[#A88954]/30 my-3"
                        aria-hidden="true"
                      />

                      <p className="text-xs text-[#E8E5DD]/85 leading-relaxed">
                        {area.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#C8A464]/80 tabular-nums">
                        {area.number} / 10
                      </span>
                      <span className="w-7 h-7 rounded-full border border-[#A88954]/50 inline-flex items-center justify-center text-[#F8F7F2] group-hover:bg-[#C8A464] group-hover:text-[#1E3A2F] group-hover:border-[#C8A464] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Core Physics Research Fields (01 - 05) */}
        <Reveal delay={0.08}>
          <div className="mt-8 pt-7 border-t border-[#E8E5DD]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#77746D]">
                Core Research Fields · 01 — 05
              </p>
              <span className="text-[11px] font-mono text-[#A88954]">
                Foundational Physics &amp; Ionics Specializations
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#E8E5DD] rounded-[6px] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#E8E5DD] bg-[#F8F7F2]">
              {FOUNDER_PROFILE.fieldsOfResearch.map((field, idx) => (
                <div
                  key={field}
                  className="p-4 sm:p-5 hover:bg-[#FFFFFF] transition-colors flex flex-col justify-between gap-2"
                >
                  <span className="font-mono text-[11px] font-medium text-[#A88954] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif font-semibold text-sm sm:text-[15px] text-[#252525] leading-snug">
                    {field}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Detailed Applied Research Breakdown (Full /research Page) */}
        {!compact && (
          <div className="mt-14 pt-12 border-t border-[#E8E5DD] divide-y divide-[#E8E5DD]">
            {RESEARCH_AREAS.map((area, index) => {
              const reverseDesktop = index % 2 === 1;

              return (
                <Reveal key={area.id} delay={index * 0.04}>
                  <article className="group py-12 lg:py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    <div
                      className={`lg:col-span-5 ${
                        reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ImageReveal>
                        <div className="rounded-[6px] border border-[#E8E5DD] bg-[#F8F7F2] overflow-hidden">
                          <div className="aspect-[4/3] overflow-hidden bg-[#1E3A2F]">
                            <ScientificImage
                              src={area.image}
                              alt={area.imageAlt}
                              className={`w-full h-full object-cover ${area.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                            />
                          </div>
                        </div>
                      </ImageReveal>
                    </div>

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
                        <div className="mt-7 pt-5 border-t border-[#E8E5DD]">
                          <button
                            type="button"
                            onClick={() => onNavigate(area.routePath)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A2F] hover:text-[#A88954] transition-colors cursor-pointer"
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
        )}
      </div>
    </section>
  );
}
