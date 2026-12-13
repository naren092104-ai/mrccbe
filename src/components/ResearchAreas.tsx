import { useState } from 'react';
import { Atom, BatteryCharging, ChevronDown, Cpu, Flame, Layers, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RESEARCH_AREAS, type ResearchArea } from '../data/researchAreas';
import { ResearchIllustration } from './ResearchIllustrations';
import { Reveal } from './Reveal';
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
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="research-areas"
      className="bg-[#F8FAFC] border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#0A66C2] mb-2">
                Core Research Programmes
              </p>
              <h2 className="font-serif font-bold text-[#072A54] text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight">
                Five Pillars of Advanced Functional Materials &amp; Clean Energy
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Systematic investigations spanning solid-state ionic transport, macromolecular engineering, electrochemical impedance, and clean energy device evaluation.
            </p>
          </div>
        </Reveal>

        <div className="space-y-8">
          {RESEARCH_AREAS.map((area, index) => {
            const Icon = getResearchIcon(area.schematicType);
            const reverseDesktop = index % 2 === 1;
            const isExpanded = expandedId === area.id;

            return (
              <Reveal key={area.id} delay={index * 0.04}>
                <article className="group bg-white border border-[#D8E2EC] hover:border-[#0A66C2]/60 transition-colors duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Scientific Illustration Column */}
                  <div
                    className={`lg:col-span-5 min-h-[260px] sm:min-h-[300px] border-b lg:border-b-0 border-[#D8E2EC] overflow-hidden transition-transform duration-500 ${
                      reverseDesktop
                        ? 'lg:order-2 lg:border-l'
                        : 'lg:order-1 lg:border-r'
                    }`}
                  >
                    <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.015]">
                      <ResearchIllustration variant={area.schematicType} />
                    </div>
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
                          <span className="font-mono text-sm font-semibold text-[#0A66C2] tabular-nums">
                            {area.number}.
                          </span>
                          <span className="text-xs font-mono tracking-wider uppercase text-[#475569]">
                            {area.subtitle}
                          </span>
                        </div>
                        <Icon
                          className="w-5 h-5 text-[#072A54] stroke-[1.6] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#072A54] mb-3.5 group-hover:text-[#0A66C2] transition-colors">
                        {area.number}. {area.title}
                      </h3>

                      <p className="text-base text-[#0F1D2E] leading-relaxed mb-6 max-w-[60ch]">
                        {area.description}
                      </p>

                      <ul className="space-y-2 text-sm text-[#475569]">
                        {area.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#0A66C2] font-mono text-xs mt-1"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Expandable Characterization Methodology Detail */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 p-4 bg-[#F8FAFC] border border-[#D8E2EC]">
                              <p className="text-[11px] font-mono uppercase tracking-wider text-[#0A66C2] mb-2">
                                Characterization &amp; Analytical Methods
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {area.methodology.map((method) => (
                                  <span
                                    key={method}
                                    className="px-2.5 py-1 text-xs bg-white border border-[#D8E2EC] text-[#072A54]"
                                  >
                                    {method}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#EAF0F6] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-4">
                        {onNavigate && (
                          <button
                            type="button"
                            onClick={() => onNavigate(area.routePath)}
                            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#072A54] hover:bg-[#0A66C2] transition-colors cursor-pointer"
                          >
                            <span>Explore Research Area</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === area.id ? null : area.id))
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#475569] hover:text-[#072A54] transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Methods' : 'Analytical Methods'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {onNavigate && (
                        <button
                          type="button"
                          onClick={() => onNavigate('/contact')}
                          className="text-xs font-medium text-[#0A66C2] hover:text-[#072A54] transition-colors cursor-pointer"
                        >
                          Enquire About Testing →
                        </button>
                      )}
                    </div>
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
