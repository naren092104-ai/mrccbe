import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COLLABORATION_SERVICES } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { MagneticButton } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface ServicesProps {
  compact?: boolean;
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

export const INQUIRY_SUBJECT_EVENT = 'mrc:set-inquiry-subject';

export function Services({ compact = false, onNavigate }: ServicesProps) {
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
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-14 lg:py-20 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Full-Width Forest Charcoal Collaborate Banner */}
        <Reveal>
          <div className="relative rounded-[10px] overflow-hidden bg-[#1E3A2F] border border-[#14271F] shadow-[0_12px_30px_rgba(30,58,47,0.12)]">
            {/* Subtle Left Authentic Laboratory Imagery Blend */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-y-0 left-0 w-72 overflow-hidden pointer-events-none"
            >
              <ScientificImage
                src={MRC_ASSETS.labReagents}
                alt=""
                className="w-full h-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A2F]/35 via-[#1E3A2F]/80 to-[#1E3A2F]" />
            </div>

            <div className="relative z-10 px-6 py-7 sm:px-10 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 flex items-center gap-4 lg:pl-12">
                <span
                  className="w-[3px] h-10 bg-[#C8A464] shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <h2 className="font-serif italic font-semibold text-2xl sm:text-[2rem] text-[#FFFFFF] leading-tight">
                  Collaborate with MRC
                </h2>
              </div>

              <p className="lg:col-span-4 text-sm text-[#E8E5DD]/90 leading-relaxed">
                Partner with us for research testing, scientific consultation, joint ventures, MoU opportunities, and funded project support.
              </p>

              <div className="lg:col-span-3 flex lg:justify-end">
                <MagneticButton
                  type="button"
                  onClick={() => handleEnquire('Research Services Enquiry')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[4px] text-sm font-semibold text-[#1E3A2F] bg-[#C8A464] hover:bg-[#D7B77B] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Research Enquiry</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Verified Services & Collaboration Opportunities Grid / Directory */}
        <Reveal delay={0.06}>
          {compact ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {COLLABORATION_SERVICES.map((service) => (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => handleEnquire(service.subjectPreset)}
                  className="group text-left rounded-[6px] bg-[#FFFFFF] border border-[#E8E5DD] hover:border-[#A88954] p-4 sm:p-5 transition-colors flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] font-medium text-[#A88954] tabular-nums">
                        {service.number}
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#77746D] group-hover:text-[#1E3A2F] group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-serif font-semibold text-base text-[#252525] group-hover:text-[#1E3A2F] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#77746D] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#E8E5DD] rounded-[6px] border border-[#E8E5DD] bg-[#FFFFFF]">
              {COLLABORATION_SERVICES.map((service) => (
                <article
                  key={service.number}
                  className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center hover:bg-[#F8F7F2]/60 transition-colors px-4 sm:px-6"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs font-medium text-[#A88954] tabular-nums shrink-0">
                      {service.number}.
                    </span>
                    <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#252525] group-hover:text-[#1E3A2F] transition-colors">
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
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#1E3A2F] hover:text-[#A88954] transition-colors cursor-pointer"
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
          )}
        </Reveal>
      </div>
    </section>
  );
}
