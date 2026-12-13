import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Database,
  Expand,
  FlaskConical,
  Thermometer,
  X,
} from 'lucide-react';
import { LAB_GALLERY_PHOTOS, LABORATORY_FACILITIES } from '../data/researchAreas';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface FacilitiesProps {
  compact?: boolean;
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
}

const FACILITY_ICONS = {
  eis: Activity,
  'precision-ovens': Thermometer,
  'stirring-agitation': FlaskConical,
  'data-acquisition': Database,
} as const;

export function Facilities({ compact = false, onNavigate }: FacilitiesProps) {
  const [lightbox, setLightbox] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightbox]);

  return (
    <section
      id="facilities"
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-14 lg:py-20 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {compact ? (
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Sidebar Intro & CTA */}
              <div className="lg:col-span-3 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-6 h-px bg-[#A88954]" aria-hidden="true" />
                    <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#A88954]">
                      Facilities
                    </p>
                  </div>
                  <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-[2.2rem] leading-[1.1] mb-4">
                    Research Facilities
                  </h2>
                  <p className="text-sm text-[#77746D] leading-relaxed">
                    Well-equipped laboratories to synthesize, characterize and evaluate advanced functional materials.
                  </p>
                </div>

                {onNavigate && (
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/facilities')}
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[4px] bg-[#1E3A2F] hover:bg-[#14271F] text-[#F8F7F2] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                    >
                      <span>Explore Facilities</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C8A464]" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {/* Right 4-Column Equipment Showcase Cards */}
              <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {LABORATORY_FACILITIES.map((facility) => {
                  const Icon =
                    FACILITY_ICONS[facility.id as keyof typeof FACILITY_ICONS] ??
                    Activity;

                  return (
                    <article
                      key={facility.id}
                      className="group rounded-[6px] overflow-hidden bg-[#FFFFFF] border border-[#E8E5DD] hover:border-[#A88954] transition-all duration-300 flex flex-col shadow-[0_2px_10px_rgba(30,58,47,0.03)]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: facility.image,
                            title: facility.title,
                            caption: `${facility.description} (${facility.imageAlt})`,
                          })
                        }
                        aria-label={`Inspect photograph of ${facility.title}`}
                        className="relative block w-full aspect-[16/10] border-b border-[#E8E5DD] overflow-hidden bg-[#1E3A2F] cursor-pointer text-left"
                      >
                        <ScientificImage
                          src={facility.image}
                          alt={facility.imageAlt}
                          className={`w-full h-full object-cover ${facility.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                        />
                        <span className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono uppercase bg-[#FFFFFF]/95 text-[#252525] border border-[#E8E5DD] rounded-[3px]">
                          <Expand className="w-2.5 h-2.5 text-[#A88954]" aria-hidden="true" />
                          <span>Inspect</span>
                        </span>
                      </button>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="flex items-start gap-3">
                          <span className="w-8 h-8 rounded-[4px] bg-[#F8F7F2] border border-[#E8E5DD] shrink-0 inline-flex items-center justify-center text-[#A88954]">
                            <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                          </span>
                          <h3 className="font-serif font-semibold text-sm sm:text-[15px] text-[#252525] leading-snug group-hover:text-[#1E3A2F] transition-colors">
                            {facility.title}
                          </h3>
                        </div>
                        <p className="text-xs text-[#77746D] leading-relaxed">
                          {facility.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ) : (
          <>
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-[#E8E5DD]">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-6 h-px bg-[#A88954]" aria-hidden="true" />
                    <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954]">
                      Laboratory Infrastructure
                    </p>
                  </div>
                  <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.1]">
                    Research Facilities
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[#77746D] leading-relaxed lg:text-right">
                    Dedicated instrumentation supporting thermal conditioning, homogeneous synthesis, impedance spectroscopy, and electrochemical logging.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {LABORATORY_FACILITIES.map((facility, index) => (
                <Reveal key={facility.id} delay={index * 0.06}>
                  <article className="group h-full flex flex-col rounded-[6px] overflow-hidden bg-[#FFFFFF] border border-[#E8E5DD] hover:border-[#A88954] transition-colors duration-300">
                    <ImageReveal delay={index * 0.05}>
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: facility.image,
                            title: facility.title,
                            caption: facility.imageAlt,
                          })
                        }
                        aria-label={`Inspect photograph of ${facility.title}`}
                        className="relative block w-full aspect-[16/10] border-b border-[#E8E5DD] overflow-hidden bg-[#1E3A2F] cursor-pointer text-left"
                      >
                        <ScientificImage
                          src={facility.image}
                          alt={facility.imageAlt}
                          className={`w-full h-full object-cover ${facility.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase bg-[#FFFFFF]/95 text-[#252525] border border-[#E8E5DD]">
                          <Expand className="w-3 h-3 text-[#A88954]" aria-hidden="true" />
                          <span>Inspect</span>
                        </span>
                      </button>
                    </ImageReveal>

                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A88954] mb-2">
                          Facility {facility.number}
                        </p>
                        <h3 className="font-serif font-semibold text-xl text-[#252525] leading-snug mb-2.5 group-hover:text-[#1E3A2F] transition-colors">
                          {facility.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#77746D] leading-relaxed">
                          {facility.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Supplementary Laboratory Gallery */}
            <Reveal delay={0.08}>
              <div className="mt-14 pt-12 border-t border-[#E8E5DD]">
                <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#A88954] mb-2">
                  Additional Equipment &amp; Library
                </p>
                <h3 className="font-serif font-semibold text-2xl text-[#252525] mb-8">
                  Laboratory Environment Gallery
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {LAB_GALLERY_PHOTOS.map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: photo.src,
                          title: photo.title,
                          caption: photo.caption,
                        })
                      }
                      className="group text-left rounded-[6px] bg-[#FFFFFF] border border-[#E8E5DD] hover:border-[#A88954] transition-colors cursor-pointer flex flex-col overflow-hidden"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E8E5DD] bg-[#1E3A2F]">
                        <ScientificImage
                          src={photo.src}
                          alt={photo.title}
                          className={`w-full h-full object-cover ${photo.position} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                        />
                      </div>
                      <div className="p-5">
                        <p className="font-serif font-semibold text-base text-[#252525] group-hover:text-[#1E3A2F] transition-colors">
                          {photo.title}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#77746D] leading-relaxed">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </>
        )}
      </div>

      {/* Accessible Photo Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 bg-[#252525]/88 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E8E5DD] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden rounded-[6px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#E8E5DD] flex items-center justify-between gap-4">
              <p className="font-serif font-semibold text-sm sm:text-base text-[#252525] truncate">
                {lightbox.title}
              </p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#77746D] hover:text-[#252525] hover:bg-[#F8F7F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#F8F7F2] overflow-auto flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E8E5DD] text-xs sm:text-sm text-[#77746D]">
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
