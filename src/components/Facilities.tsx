import { Activity, Flame, FlaskConical, MonitorCheck } from 'lucide-react';
import { LABORATORY_FACILITIES, type FacilityItem } from '../data/researchAreas';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import { ScientificSchematic } from './ScientificSchematic';

function getFacilityIcon(type: FacilityItem['schematicType']) {
  switch (type) {
    case 'eis':
      return Activity;
    case 'oven':
      return Flame;
    case 'stirrer':
      return FlaskConical;
    case 'workstation':
      return MonitorCheck;
  }
}

export function Facilities() {
  return (
    <section
      id="facilities"
      className="bg-white border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9] mb-2">
                Analytical Infrastructure
              </p>
              <h2 className="font-serif font-bold text-[#073B70] text-2xl sm:text-3xl lg:text-[2.15rem] leading-tight">
                Advanced Research &amp; Characterization Facilities
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Dedicated instrumentation for controlled material preparation, thermal conditioning, impedance analysis, and multi-channel electrochemical data logging.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LABORATORY_FACILITIES.map((facility, index) => {
            const Icon = getFacilityIcon(facility.schematicType);

            return (
              <Reveal key={facility.id} delay={index * 0.05}>
                <article className="h-full flex flex-col border border-[#D8E2EC] bg-white">
                  <div className="aspect-[16/10] border-b border-[#D8E2EC] overflow-hidden bg-[#F7FAFC]">
                    {facility.schematicType === 'stirrer' ||
                    facility.schematicType === 'workstation' ? (
                      <ScientificSchematic variant={facility.schematicType} />
                    ) : (
                      <ScientificImage
                        src={facility.image!}
                        alt={facility.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="font-mono text-xs font-medium tracking-wider uppercase text-[#0878C9] tabular-nums">
                        Facility {facility.number}
                      </span>
                      <Icon
                        className="w-5 h-5 text-[#073B70] stroke-[1.6]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#073B70] leading-snug mb-3">
                      {facility.number}. {facility.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                      {facility.description}
                    </p>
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
