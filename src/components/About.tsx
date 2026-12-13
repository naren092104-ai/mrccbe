import { ArrowRight } from 'lucide-react';
import { MRC_ASSETS, MRC_CONTACT } from '../lib/constants';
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
    <section id="about-mrc" className="bg-[#F7FAFC] border-b border-[#D8E2EC] py-16 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Institutional Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <MrcLogo size="lg" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9]">
                      About MRC
                    </p>
                    <p className="text-sm font-semibold text-[#073B70]">
                      Material Research Center · Coimbatore
                    </p>
                  </div>
                </div>

                <h2 className="font-serif font-bold text-[#073B70] text-2xl sm:text-3xl lg:text-[2.15rem] leading-tight mb-6">
                  Driving Innovation Through Advanced Materials Research
                </h2>

                <div className="space-y-4 text-base text-[#142233] leading-relaxed max-w-[62ch]">
                  <p>
                    Material Research Center (MRC) is an advanced research and analytical characterization facility situated in Coimbatore.
                  </p>
                  <p className="text-[#475569]">
                    We bridge fundamental electrochemical science and applied engineering to deliver scalable innovations in clean energy storage, high-performance battery systems, and nanostructured composites.
                  </p>
                </div>
              </div>

              <dl className="mt-8 pt-6 border-t border-[#D8E2EC] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#475569]">
                    Location
                  </dt>
                  <dd className="mt-1 font-medium text-[#142233]">
                    Ramanathapuram, {MRC_CONTACT.cityRegion}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#475569]">
                    Primary Disciplines
                  </dt>
                  <dd className="mt-1 font-medium text-[#142233]">
                    Solid-State Ionics, Electrochemistry &amp; Clean Energy
                  </dd>
                </div>
              </dl>

              {showLearnMore && onNavigate && (
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#073B70] hover:text-[#0878C9] transition-colors cursor-pointer"
                  >
                    <span>Read Full Institutional Profile</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Laboratory Imagery */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-1 min-h-[280px] sm:min-h-[340px] border border-[#D8E2EC] bg-white overflow-hidden">
                <ScientificImage
                  src={MRC_ASSETS.aboutLab}
                  alt="Analytical materials characterization bench with solid electrolyte pellets, optical microscope, and synthesis glassware"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#475569]">
                Fig. 2 — Analytical synthesis and solid-electrolyte characterization workspace supporting academic scholars and collaborative research.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
