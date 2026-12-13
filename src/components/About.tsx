import { ArrowRight, MapPin } from 'lucide-react';
import { MRC_ASSETS, MRC_CONTACT } from '../lib/constants';
import { ImageReveal } from './MotionPrimitives';
import { MrcLogo } from './MrcLogo';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface AboutProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
  showLearnMore?: boolean;
}

export function About({ onNavigate, showLearnMore = true }: AboutProps) {
  return (
    <section
      id="about-mrc"
      className="bg-[#FFFFFF] border-b border-[#E8E5DD] py-16 lg:py-24 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Concise Institutional Introduction */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-4">
                <MrcLogo size="lg" />
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="w-5 h-px bg-[#A88954]" aria-hidden="true" />
                    <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#A88954]">
                      About MRC
                    </p>
                  </div>
                  <p className="font-serif font-semibold text-base text-[#252525]">
                    {MRC_CONTACT.organizationName}
                  </p>
                </div>
              </div>

              <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl leading-[1.12] tracking-tight">
                Driving Innovation Through Advanced Materials Research
              </h2>

              <div className="space-y-4 text-base text-[#252525]/90 leading-relaxed max-w-[56ch]">
                <p>
                  Material Research Center (MRC) is an advanced research and analytical characterization facility situated in Coimbatore.
                </p>
                <p className="text-[#77746D]">
                  We bridge fundamental electrochemical science and applied engineering to deliver scalable innovations in clean energy storage, high-performance battery systems, and nanostructured composites.
                </p>
              </div>

              <dl className="pt-6 border-t border-[#E8E5DD] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#77746D] mb-1">
                    Run By
                  </dt>
                  <dd className="font-medium text-[#252525]">
                    {MRC_CONTACT.trustName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#77746D] mb-1">
                    Location
                  </dt>
                  <dd className="font-medium text-[#252525] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#A88954] shrink-0" aria-hidden="true" />
                    <span>Ramanathapuram, {MRC_CONTACT.cityRegion}</span>
                  </dd>
                </div>
              </dl>

              {showLearnMore && onNavigate && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-[4px] bg-[#1E3A2F] hover:bg-[#14271F] text-xs font-medium text-[#F8F7F2] tracking-wide transition-colors cursor-pointer"
                  >
                    <span>Read Full Institutional Profile</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C8A464]" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Authentic Laboratory Visual Pair */}
            <div className="lg:col-span-6">
              <ImageReveal>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <div className="sm:col-span-7 rounded-[6px] bg-[#F8F7F2] border border-[#E8E5DD] p-2.5">
                    <div className="aspect-[4/4.5] rounded-[4px] overflow-hidden bg-[#1E3A2F]">
                      <ScientificImage
                        src={MRC_ASSETS.labOvensDetail}
                        alt="MRC Coimbatore precision laboratory hot air oven and vacuum oven"
                        className="w-full h-full object-cover object-[center_50%]"
                      />
                    </div>
                    <p className="pt-2.5 text-xs font-serif italic text-[#77746D]">
                      Precision thermal conditioning and drying ovens at MRC.
                    </p>
                  </div>

                  <div className="sm:col-span-5 rounded-[6px] bg-[#F8F7F2] border border-[#E8E5DD] p-2.5 flex flex-col justify-between">
                    <div className="aspect-[4/4.5] sm:aspect-auto sm:flex-1 rounded-[4px] overflow-hidden bg-[#1E3A2F]">
                      <ScientificImage
                        src={MRC_ASSETS.labLibrary}
                        alt="Materials Research Center reference library and experimental data"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <p className="pt-2.5 text-xs font-serif italic text-[#77746D]">
                      Solid-State Ionics archive and reference library.
                    </p>
                  </div>
                </div>
              </ImageReveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
