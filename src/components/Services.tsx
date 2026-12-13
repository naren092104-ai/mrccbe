import { ArrowRight } from 'lucide-react';
import { COLLABORATION_SERVICES } from '../data/researchAreas';
import { MagneticButton } from './MotionPrimitives';
import { Reveal } from './Reveal';
import type { RoutePath } from '../hooks/useRouter';

interface ServicesProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

export const INQUIRY_SUBJECT_EVENT = 'mrc:set-inquiry-subject';

export function Services({ onNavigate }: ServicesProps) {
  const handleEnquire = (subjectPreset: string) => {
    try {
      sessionStorage.setItem('mrc_preset_subject', subjectPreset);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(
      new CustomEvent(INQUIRY_SUBJECT_EVENT, { detail: subjectPreset })
    );
    if (onNavigate) {
      onNavigate('/contact');
    } else {
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      className="bg-[#F8FAFC] bg-scientific-grid border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#0A66C2] mb-2">
                Research Collaboration &amp; Testing
              </p>
              <h2 className="font-serif font-bold text-[#072A54] text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight">
                Academic Partnerships, Lab Testing &amp; Scholar Support
              </h2>
            </div>

            {onNavigate && (
              <MagneticButton
                type="button"
                onClick={() => handleEnquire('Research Collaboration Enquiry')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#072A54] hover:bg-[#0A66C2] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
              >
                <span>Initiate Collaboration</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D8E2EC]">
            {COLLABORATION_SERVICES.map((service) => (
              <article
                key={service.number}
                className="group p-7 sm:p-8 border-r border-b border-[#D8E2EC] bg-white hover:bg-[#EAF6FF]/35 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-semibold text-[#0A66C2] tabular-nums">
                      {service.number}.
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#475569] px-2 py-0.5 bg-[#F8FAFC] border border-[#D8E2EC]">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#072A54] mb-2.5 group-hover:text-[#0A66C2] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EAF0F6]">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.subjectPreset)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#072A54] group-hover:text-[#0A66C2] transition-colors cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
