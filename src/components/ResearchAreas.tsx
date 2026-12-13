import { Atom, BatteryCharging, Cpu, Flame, Layers, ArrowRight } from 'lucide-react';
import { RESEARCH_AREAS, type ResearchArea } from '../data/researchAreas';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import { ScientificSchematic } from './ScientificSchematic';
import type { RoutePath } from '../hooks/useRouter';

interface ResearchAreasProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

function getResearchIcon(type: ResearchArea['schematicType']) {
  switch (type) {
    case 'electrolyte':
      return Layers;
    case 'battery':
      return BatteryCharging;
    case 'supercapacitor':
      return Cpu;
    case 'polymer':
      return Atom;
    case 'fuelcell':
      return Flame;
  }
}

export function ResearchAreas({ onNavigate }: ResearchAreasProps) {
  return (
    <section
      id="research-areas"
      className="bg-[#F7FAFC] border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9] mb-2">
                Core Research Programmes
              </p>
              <h2 className="font-serif font-bold text-[#073B70] text-2xl sm:text-3xl lg:text-[2.15rem] leading-tight">
                Five Pillars of Advanced Functional Materials &amp; Clean Energy
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Systematic investigation spanning fundamental ionic transport mechanisms, polymer and ceramic synthesis, and full electrochemical cell prototyping.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {RESEARCH_AREAS.map((area, index) => {
            const Icon = getResearchIcon(area.schematicType);
            const reverseDesktop = index % 2 === 1;

            return (
              <Reveal key={area.id} delay={index * 0.04}>
                <article className="bg-white border border-[#D8E2EC] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 min-h-[240px] sm:min-h-[280px] border-b lg:border-b-0 border-[#D8E2EC] overflow-hidden bg-[#F7FAFC] ${
                      reverseDesktop
                        ? 'lg:order-2 lg:border-l'
                        : 'lg:order-1 lg:border-r'
                    }`}
                  >
                    {area.schematicType === 'supercapacitor' ||
                    area.schematicType === 'fuelcell' ? (
                      <ScientificSchematic variant={area.schematicType} />
                    ) : (
                      <ScientificImage
                        src={area.image!}
                        alt={area.imageAlt}
                        className={`w-full h-full object-cover ${
                          area.schematicType === 'electrolyte'
                            ? 'object-[center_22%]'
                            : 'object-center'
                        }`}
                      />
                    )}
                  </div>

                  {/* Editorial Content Column */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between ${
                      reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#EAF0F6]">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-medium text-[#0878C9] tabular-nums">
                            {area.number}.
                          </span>
                          <span className="text-xs font-medium tracking-wider uppercase text-[#475569]">
                            Research Division
                          </span>
                        </div>
                        <Icon
                          className="w-5 h-5 text-[#073B70] stroke-[1.6] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#073B70] mb-3.5">
                        {area.number}. {area.title}
                      </h3>

                      <p className="text-base text-[#142233] leading-relaxed mb-6 max-w-[60ch]">
                        {area.description}
                      </p>

                      <ul className="space-y-2 text-sm text-[#475569]">
                        {area.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#0878C9] font-mono text-xs mt-1"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {onNavigate && (
                      <div className="mt-7 pt-5 border-t border-[#EAF0F6]">
                        <button
                          type="button"
                          onClick={() => onNavigate('/contact')}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#073B70] hover:text-[#0878C9] transition-colors cursor-pointer"
                        >
                          <span>Inquire About {area.title}</span>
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
