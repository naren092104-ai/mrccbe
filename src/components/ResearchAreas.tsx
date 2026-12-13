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
      className="bg-[#04142B] border-b border-white/10 py-16 lg:py-24 scroll-mt-[72px] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(10,102,194,0.16),transparent_60%)] pointer-events-none"
      />
      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#38BDF8] mb-2">
                Core Research Programmes
              </p>
              <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight">
                Five Pillars of Advanced Functional Materials &amp; Clean Energy
              </h2>
            </div>
            <p className="text-sm text-[#CBD5E1] max-w-md leading-relaxed">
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
                <article className="group mrc-glass-card mrc-glass-card-hover grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
                  {/* Scientific Illustration Column */}
                  <div
                    className={`lg:col-span-5 min-h-[260px] sm:min-h-[300px] border-b lg:border-b-0 border-white/12 overflow-hidden ${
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
                      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-white/12">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-semibold text-[#22D3EE] tabular-nums">
                            {area.number}.
                          </span>
                          <span className="text-xs font-mono tracking-wider uppercase text-[#93C5FD]">
                            {area.subtitle}
                          </span>
                        </div>
                        <Icon
                          className="w-5 h-5 text-[#38BDF8] stroke-[1.6] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-white mb-3.5 group-hover:text-[#38BDF8] transition-colors">
                        {area.number}. {area.title}
                      </h3>

                      <p className="text-base text-[#E2E8F0] leading-relaxed mb-6 max-w-[60ch]">
                        {area.description}
                      </p>

                      <ul className="space-y-2 text-sm text-[#CBD5E1]">
                        {area.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#22D3EE] font-mono text-xs mt-1"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 p-4 bg-[#031024]/80 border border-white/15">
                              <p className="text-[11px] font-mono uppercase tracking-wider text-[#22D3EE] mb-2">
                                Characterization &amp; Analytical Methods
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {area.methodology.map((method) => (
                                  <span
                                    key={method}
                                    className="px-2.5 py-1 text-xs bg-[#0A2550]/60 border border-[#38BDF8]/25 text-[#E2E8F0]"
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

                    <div className="mt-7 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-4">
                        {onNavigate && (
                          <button
                            type="button"
                            onClick={() => onNavigate(area.routePath)}
                            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#031024] bg-white hover:bg-[#EAF6FF] transition-colors cursor-pointer"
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
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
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
                          className="text-xs font-medium text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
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
