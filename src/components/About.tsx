import { ArrowRight, MapPin } from 'lucide-react';
import { MRC_ASSETS, MRC_CONTACT } from '../lib/constants';
import { ImageReveal } from './MotionPrimitives';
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
      className="bg-white border-b border-[#DDE5EE] py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Institutional Introduction Column */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-3">
                  About MRC · Institutional Overview
                </p>
                <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] tracking-tight">
                  Research That Moves Science Forward.
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-[1.05rem] text-[#0D1B2A] leading-relaxed max-w-[58ch]">
                <p>
                  Material Research Center (MRC) is an advanced materials science research and electrochemical characterization institution situated in Coimbatore, Tamil Nadu, India.
                </p>
                <p className="text-[#4A5B6E]">
                  Bridging fundamental solid-state ionics and applied electrochemistry, MRC investigates polymer and ceramic electrolytes, next-generation battery systems, supercapacitors, nanocomposites, and clean hydrogen fuel-cell membranes—while mentoring postgraduate and doctoral scholars.
                </p>
              </div>

              <dl className="pt-6 border-t border-[#DDE5EE] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5B6E] mb-1">
                    Location
                  </dt>
                  <dd className="font-medium text-[#061D35] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1477B8] shrink-0" aria-hidden="true" />
                    <span>Ramanathapuram, {MRC_CONTACT.cityRegion}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5B6E] mb-1">
                    Primary Focus
                  </dt>
                  <dd className="font-medium text-[#061D35]">
                    Solid-State Ionics &amp; Clean Energy Storage
                  </dd>
                </div>
              </dl>

              {showLearnMore && onNavigate && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#092D50] hover:text-[#1477B8] transition-colors cursor-pointer"
                  >
                    <span>About MRC</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Authentic Laboratory Photography Column */}
            <div className="lg:col-span-6 space-y-5">
              <ImageReveal>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <div className="sm:col-span-7 border border-[#DDE5EE] bg-white overflow-hidden">
                    <div className="aspect-[4/4.5] overflow-hidden">
                      <ScientificImage
                        src={MRC_ASSETS.labOvensDetail}
                        alt="MRC Coimbatore NEWLAB hot air oven, INDFURR vacuum oven, and digital analytical balance"
                        className="w-full h-full object-cover object-[center_50%]"
                      />
                    </div>
                    <p className="p-3.5 text-xs font-serif italic text-[#4A5B6E] border-t border-[#DDE5EE]">
                      Precision thermal conditioning and vacuum annealing ovens at MRC.
                    </p>
                  </div>

                  <div className="sm:col-span-5 border border-[#DDE5EE] bg-white overflow-hidden flex flex-col justify-between">
                    <div className="aspect-[4/4.5] sm:aspect-auto sm:flex-1 overflow-hidden">
                      <ScientificImage
                        src={MRC_ASSETS.labStirringAndOvens}
                        alt="Multi-unit temperature-controlled magnetic stirring synthesis bench at MRC"
                        className="w-full h-full object-cover object-[center_52%]"
                      />
                    </div>
                    <p className="p-3.5 text-xs font-serif italic text-[#4A5B6E] border-t border-[#DDE5EE]">
                      Polymer electrolyte synthesis &amp; agitation bay.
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
