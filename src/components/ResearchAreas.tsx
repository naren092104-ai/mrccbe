import { ArrowRight } from 'lucide-react';
import { RESEARCH_AREAS } from '../data/researchAreas';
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
      className="bg-white border-b border-[#DDE5EE] py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-14 border-b border-[#DDE5EE]">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-3">
                Research Programmes · 01 — 05
              </p>
              <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] tracking-tight">
                Areas of Scientific Research
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#4A5B6E] leading-relaxed">
              Five interconnected research divisions spanning solid-state ionic transport, functional macromolecular chemistry, and next-generation electrochemical energy storage.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-[#DDE5EE]">
          {RESEARCH_AREAS.map((area, index) => {
            const reverseDesktop = index % 2 === 1;

            return (
              <Reveal key={area.id} delay={index * 0.03}>
                <article className="group py-12 lg:py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Authentic Scientific Imagery Column */}
                  <div
                    className={`lg:col-span-5 ${
                      reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ImageReveal>
                      <div className="border border-[#DDE5EE] bg-[#F4F7FA] overflow-hidden">
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#061D35]">
                          <ScientificImage
                            src={area.image}
                            alt={area.imageAlt}
                            className={`w-full h-full object-cover ${area.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D35]/45 via-transparent to-transparent"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono tracking-[0.16em] uppercase bg-[#061D35]/85 text-white">
                            AREA {area.number}
                          </span>
                        </div>
                        <p className="px-4 py-3 text-xs font-serif italic text-[#4A5B6E] bg-white border-t border-[#DDE5EE]">
                          {area.imageCaption}
                        </p>
                      </div>
                    </ImageReveal>
                  </div>

                  {/* Editorial Typography & Research Details Column */}
                  <div
                    className={`lg:col-span-7 flex flex-col justify-between ${
                      reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-mono text-xs font-semibold text-[#1477B8] tabular-nums">
                          {area.number} / 05
                        </span>
                        <span className="w-6 h-px bg-[#DDE5EE]" aria-hidden="true" />
                        <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                          {area.subtitle}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#061D35] leading-tight mb-4 group-hover:text-[#1477B8] transition-colors">
                        {area.title}
                      </h3>

                      <p className="text-base sm:text-[1.05rem] text-[#0D1B2A] leading-relaxed mb-6 max-w-[58ch]">
                        {area.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#DDE5EE]">
                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#092D50] font-semibold mb-2.5">
                            Research Scope
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#4A5B6E]">
                            {area.focusPoints.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span className="text-[#00A6C7] font-mono text-xs mt-1">
                                  —
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#092D50] font-semibold mb-2.5">
                            Characterization Methods
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#4A5B6E]">
                            {area.methodology.map((method) => (
                              <li key={method} className="flex items-start gap-2">
                                <span className="text-[#1477B8] font-mono text-xs mt-1">
                                  ·
                                </span>
                                <span>{method}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {onNavigate && (
                      <div className="mt-7 flex flex-wrap items-center gap-6">
                        <button
                          type="button"
                          onClick={() => onNavigate(area.routePath)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors cursor-pointer"
                        >
                          <span>Explore {area.title}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onNavigate('/contact')}
                          className="text-sm font-medium text-[#092D50] hover:text-[#1477B8] transition-colors cursor-pointer"
                        >
                          Enquire About Testing →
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
