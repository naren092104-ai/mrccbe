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
      className="bg-white border-b border-[#DDE5EE] py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-[#DDE5EE]">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-3">
                Academic &amp; Industrial Partnerships
              </p>
              <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-tight">
                Building Knowledge Through Collaboration.
              </h2>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <MagneticButton
                type="button"
                onClick={() => handleEnquire('Research Collaboration Enquiry')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Submit Collaboration Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DDE5EE] bg-white">
            {COLLABORATION_SERVICES.map((service) => (
              <article
                key={service.number}
                className="group p-7 sm:p-8 border-r border-b border-[#DDE5EE] flex flex-col justify-between hover:bg-[#F4F7FA]/70 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-semibold text-[#1477B8] tabular-nums">
                      {service.number}.
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#061D35] mb-3 group-hover:text-[#1477B8] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#4A5B6E] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DDE5EE]">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.subjectPreset)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#092D50] group-hover:text-[#1477B8] transition-colors cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}

            {/* 6th Architectural Cell: Direct Institutional Desk */}
            <article className="p-7 sm:p-8 border-r border-b border-[#DDE5EE] bg-[#061D35] text-white flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#00A6C7] mb-3">
                  Scholar &amp; Institutional Desk
                </p>
                <h3 className="font-serif font-bold text-xl text-white mb-3">
                  Tailored Research Partnerships
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Discuss custom characterization schedules, thesis sample evaluation, or multi-institutional research proposals directly with our Coimbatore laboratory team.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => handleEnquire('Custom Institutional Collaboration')}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#00A6C7] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Connect With MRC</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
