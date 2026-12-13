import { useEffect, useState } from 'react';
import {
  Activity,
  Camera,
  Expand,
  Flame,
  FlaskConical,
  MonitorCheck,
  X,
} from 'lucide-react';
import {
  LAB_GALLERY_PHOTOS,
  LABORATORY_FACILITIES,
  type FacilityItem,
} from '../data/researchAreas';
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

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
}

export function Facilities() {
  const [viewMode, setViewMode] = useState<Record<string, 'photo' | 'schematic'>>({});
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
      className="bg-white border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#0A66C2] mb-2">
                Analytical Infrastructure · Authentic MRC Equipment
              </p>
              <h2 className="font-serif font-bold text-[#072A54] text-2xl sm:text-3xl lg:text-[2.25rem] leading-tight">
                Research Facilities &amp; Laboratory Instrumentation
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md leading-relaxed">
              Verified on-site laboratory photographs from Materials Research Center, Coimbatore—supporting controlled material synthesis, thermal conditioning, impedance spectroscopy, and load characterization.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LABORATORY_FACILITIES.map((facility, index) => {
            const Icon = getFacilityIcon(facility.schematicType);
            const activeView = viewMode[facility.id] ?? 'photo';
            const hasSchematicToggle =
              facility.schematicType === 'eis' ||
              facility.schematicType === 'stirrer' ||
              facility.schematicType === 'workstation';

            return (
              <Reveal key={facility.id} delay={index * 0.05}>
                <article className="h-full flex flex-col border border-[#D8E2EC] bg-white hover:border-[#0A66C2]/50 transition-colors">
                  <div className="relative aspect-[4/3] border-b border-[#D8E2EC] overflow-hidden bg-[#F8FAFC]">
                    {activeView === 'schematic' && hasSchematicToggle ? (
                      <ScientificSchematic
                        variant={
                          facility.schematicType === 'eis'
                            ? 'workstation'
                            : facility.schematicType === 'stirrer'
                              ? 'stirrer'
                              : 'workstation'
                        }
                      />
                    ) : (
                      <>
                        <ScientificImage
                          src={facility.image}
                          alt={facility.imageAlt}
                          className={`w-full h-full object-cover ${facility.imagePosition} transition-transform duration-500 hover:scale-[1.03]`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: facility.image,
                              title: facility.title,
                              caption: facility.imageAlt,
                            })
                          }
                          aria-label={`Enlarge photograph of ${facility.title}`}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono bg-[#041326]/85 text-white border border-white/20 hover:bg-[#0A66C2] transition-colors cursor-pointer"
                        >
                          <Expand className="w-3 h-3" aria-hidden="true" />
                          <span>Inspect Photo</span>
                        </button>
                      </>
                    )}

                    <div className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase bg-[#041326]/85 text-[#E2E8F0] border border-white/15">
                      {activeView === 'schematic'
                        ? 'SCIENTIFIC MODEL'
                        : facility.equipmentTag}
                    </div>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="font-mono text-xs font-semibold tracking-wider uppercase text-[#0A66C2] tabular-nums">
                          Facility {facility.number}
                        </span>
                        <div className="flex items-center gap-3">
                          {hasSchematicToggle && (
                            <button
                              type="button"
                              onClick={() =>
                                setViewMode((prev) => ({
                                  ...prev,
                                  [facility.id]:
                                    activeView === 'photo' ? 'schematic' : 'photo',
                                }))
                              }
                              className="text-[11px] font-mono px-2.5 py-1 border border-[#D8E2EC] text-[#072A54] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
                            >
                              {activeView === 'photo'
                                ? 'View Schematic'
                                : 'View Lab Photo'}
                            </button>
                          )}
                          <Icon
                            className="w-5 h-5 text-[#072A54] stroke-[1.6]"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <h3 className="font-serif font-bold text-lg sm:text-xl text-[#072A54] leading-snug mb-3">
                        {facility.number}. {facility.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-5">
                        {facility.description}
                      </p>
                    </div>

                    <ul className="pt-4 border-t border-[#EAF0F6] space-y-1.5 text-xs text-[#475569]">
                      {facility.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <span className="font-mono text-[#0A66C2]">·</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Authentic MRC Laboratory Photographic Documentation Strip */}
        <Reveal delay={0.1}>
          <div className="mt-12 pt-10 border-t border-[#D8E2EC]">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Camera className="w-4 h-4 text-[#0A66C2]" aria-hidden="true" />
                <h3 className="font-serif font-bold text-lg text-[#072A54]">
                  Documentary Laboratory Gallery · Coimbatore
                </h3>
              </div>
              <span className="text-xs font-mono text-[#475569] hidden sm:inline">
                CLICK ANY PHOTOGRAPH TO INSPECT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                  className="group text-left bg-[#F8FAFC] border border-[#D8E2EC] hover:border-[#0A66C2] transition-colors cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D8E2EC]">
                    <ScientificImage
                      src={photo.src}
                      alt={photo.title}
                      className={`w-full h-full object-cover ${photo.position} transition-transform duration-500 group-hover:scale-[1.04]`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-serif font-bold text-sm text-[#072A54] group-hover:text-[#0A66C2] transition-colors">
                      {photo.title}
                    </p>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Accessible Full-Resolution Photo Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 bg-[#041326]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white border border-[#D8E2EC] max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#D8E2EC] flex items-center justify-between gap-4">
              <p className="font-serif font-bold text-sm sm:text-base text-[#072A54] truncate">
                {lightbox.title}
              </p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#475569] hover:text-[#072A54] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#041326] overflow-auto flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#D8E2EC] text-xs text-[#475569]">
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
