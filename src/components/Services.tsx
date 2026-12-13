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
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-16 lg:py-24 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-[#E8E5DD]">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
                Research Services &amp; Partnerships
              </p>
              <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1]">
                Collaborate. Research. Innovate.
              </h2>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <MagneticButton
                type="button"
                onClick={() => handleEnquire('Research Services Enquiry')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#F8F7F2] bg-[#252525] hover:bg-[#A88954] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Submit Research Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="divide-y divide-[#E8E5DD] border border-[#E8E5DD] bg-[#FFFFFF]">
            {COLLABORATION_SERVICES.map((service) => (
              <article
                key={service.number}
                className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center hover:bg-[#F8F7F2]/60 transition-colors px-2 sm:px-4"
              >
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs font-medium text-[#A88954] tabular-nums shrink-0">
                    {service.number}.
                  </span>
                  <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#252525] group-hover:text-[#A88954] transition-colors">
                    {service.title}
                  </h3>
                </div>

                <p className="md:col-span-6 text-sm text-[#77746D] leading-relaxed">
                  {service.description}
                </p>

                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.subjectPreset)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#252525] hover:text-[#A88954] transition-colors cursor-pointer"
                  >
                    <span>Enquire</span>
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
