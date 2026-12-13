import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { LAB_GALLERY_PHOTOS, LABORATORY_FACILITIES } from '../data/researchAreas';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
}

export function Facilities() {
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
      className="bg-[#F4F7FA] border-b border-[#DDE5EE] py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-[#DDE5EE]">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-3">
                On-Site Laboratory Instrumentation · Coimbatore
              </p>
              <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-tight">
                Research Infrastructure &amp; Characterization Facilities
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#4A5B6E] leading-relaxed">
              Verified photographs of actual Materials Research Center laboratory equipment supporting controlled synthesis, thermal conditioning, impedance analysis, and multi-channel telemetry.
            </p>
          </div>
        </Reveal>

        {/* Core 4 Instrumentation Suites */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LABORATORY_FACILITIES.map((facility, index) => (
            <Reveal key={facility.id} delay={index * 0.04}>
              <article className="group h-full flex flex-col bg-white border border-[#DDE5EE] hover:border-[#1477B8] transition-colors">
                <ImageReveal>
                  <div className="relative aspect-[16/11] border-b border-[#DDE5EE] overflow-hidden bg-[#061D35]">
                    <ScientificImage
                      src={facility.image}
                      alt={facility.imageAlt}
                      className={`w-full h-full object-cover ${facility.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D35]/50 via-transparent to-transparent"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono tracking-[0.14em] uppercase bg-[#061D35]/90 text-white">
                      {facility.equipmentTag}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: facility.image,
                          title: facility.title,
                          caption: facility.imageAlt,
                        })
                      }
                      aria-label={`Inspect full photograph of ${facility.title}`}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono bg-white/95 text-[#061D35] hover:bg-[#092D50] hover:text-white transition-colors cursor-pointer"
                    >
                      <Expand className="w-3 h-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </button>
                  </div>
                </ImageReveal>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider uppercase text-[#1477B8] mb-2">
                      Facility {facility.number}
                    </p>
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#061D35] leading-snug mb-3">
                      {facility.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5B6E] leading-relaxed mb-5">
                      {facility.description}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-[#DDE5EE] space-y-1.5 text-xs sm:text-sm text-[#0D1B2A]">
                    {facility.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <span className="font-mono text-[#00A6C7]">—</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Full-Width Editorial Photographic Gallery */}
        <Reveal delay={0.08}>
          <div className="mt-16 pt-12 border-t border-[#DDE5EE]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#1477B8] mb-1.5">
                  Photographic Documentation
                </p>
                <h3 className="font-serif font-bold text-2xl text-[#061D35]">
                  MRC Laboratory &amp; Archive Gallery
                </h3>
              </div>
              <p className="text-xs font-mono text-[#4A5B6E]">
                SELECT ANY PHOTOGRAPH FOR FULL RESOLUTION VIEW
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  className="group text-left bg-white border border-[#DDE5EE] hover:border-[#1477B8] transition-colors cursor-pointer flex flex-col overflow-hidden"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden border-b border-[#DDE5EE] bg-[#061D35]">
                    <ScientificImage
                      src={photo.src}
                      alt={photo.title}
                      className={`w-full h-full object-cover ${photo.position} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-serif font-bold text-base text-[#061D35] group-hover:text-[#1477B8] transition-colors">
                      {photo.title}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4A5B6E] leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Accessible Full-Screen Photo Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 bg-[#061D35]/90 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white border border-[#DDE5EE] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#DDE5EE] flex items-center justify-between gap-4">
              <p className="font-serif font-bold text-sm sm:text-base text-[#061D35] truncate">
                {lightbox.title}
              </p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#4A5B6E] hover:text-[#061D35] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#061D35] overflow-auto flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#F4F7FA] border-t border-[#DDE5EE] text-xs sm:text-sm text-[#4A5B6E]">
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
