import { ArrowRight, MapPin } from 'lucide-react';
import { MRC_ASSETS, MRC_CONTACT } from '../lib/constants';
import { MrcLogo } from './MrcLogo';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface AboutProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
  showLearnMore?: boolean;
}

const RESEARCH_OBJECTIVES = [
  {
    code: '01',
    title: 'Fundamental Ionic Transport',
    text: 'Elucidate ion conduction pathways, dielectric relaxation, and electrode–electrolyte interfacial kinetics in solid-state matrices.',
  },
  {
    code: '02',
    title: 'Sustainable Energy Materials',
    text: 'Synthesize polymer, ceramic, and composite electrolytes alongside functional electrode architectures for batteries, supercapacitors, and fuel cells.',
  },
  {
    code: '03',
    title: 'Precision Characterization & Mentorship',
    text: 'Provide reproducible impedance spectroscopy, thermal conditioning, and doctoral guidance for research scholars across universities.',
  },
] as const;

export function About({ onNavigate, showLearnMore = true }: AboutProps) {
  return (
    <section
      id="about-mrc"
      className="bg-[#04142B] bg-scientific-grid-dark border-b border-white/10 py-16 lg:py-24 scroll-mt-[72px] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(10,102,194,0.22),transparent_55%)] pointer-events-none"
      />
      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Split: Institutional Overview & Objectives */}
            <div className="lg:col-span-6 flex flex-col justify-between mrc-glass-card p-7 sm:p-10">
              <div>
                <div className="flex items-center gap-4 pb-6 mb-6 border-b border-white/12">
                  <MrcLogo size="lg" onDark />
                  <div>
                    <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#38BDF8]">
                      About MRC · Institutional Overview
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Material Research Center (MRC)
                    </p>
                    <p className="text-xs text-[#94A3B8] inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#22D3EE]" aria-hidden="true" />
                      <span>{MRC_CONTACT.cityRegion}</span>
                    </p>
                  </div>
                </div>

                <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl lg:text-[2.1rem] leading-tight mb-5">
                  Driving Innovation Through Advanced Materials Science
                </h2>

                <div className="space-y-4 text-base text-[#E2E8F0] leading-relaxed">
                  <p>
                    Material Research Center (MRC), located in Coimbatore, Tamil Nadu, India, is an independent materials science research and electrochemical characterization center established under the academic leadership of Prof. S. Selvasekarapandian.
                  </p>
                  <p className="text-[#CBD5E1]">
                    The center bridges fundamental solid-state physics and applied electrochemistry to investigate ion-conducting polymers, ceramic electrolytes, clean energy storage devices, and functional nanocomposites—while mentoring postgraduate and doctoral scholars.
                  </p>
                </div>

                {/* Research Objectives */}
                <div className="mt-8 pt-6 border-t border-white/12">
                  <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#38BDF8] mb-4">
                    Core Research Objectives
                  </p>
                  <div className="space-y-4">
                    {RESEARCH_OBJECTIVES.map((obj) => (
                      <div key={obj.code} className="flex items-start gap-3.5">
                        <span className="font-mono text-xs font-semibold text-[#22D3EE] bg-[#0A66C2]/25 border border-[#38BDF8]/30 px-2 py-0.5 shrink-0 mt-0.5">
                          {obj.code}
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-white">
                            {obj.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mt-0.5">
                            {obj.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {showLearnMore && onNavigate && (
                <div className="mt-8 pt-6 border-t border-white/12">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Read Full Institutional Profile</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Split: Authentic MRC Laboratory Documentary & Research Philosophy */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="mrc-glass-card p-3">
                <div className="aspect-[16/9] overflow-hidden bg-[#031024] border border-white/12">
                  <ScientificImage
                    src={MRC_ASSETS.labWorkshopBanner}
                    alt="Materials Research Center Workshop on XRD and Its Applications banner in Coimbatore"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="mt-2.5 px-1 text-xs font-serif italic text-[#CBD5E1]">
                  Fig. 1 — Academic workshop and institutional banner at Materials Research Center, Coimbatore – 641045.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="mrc-glass-card p-2.5">
                  <div className="aspect-[4/3] overflow-hidden bg-[#031024] border border-white/12">
                    <ScientificImage
                      src={MRC_ASSETS.labStirringAndOvens}
                      alt="Actual MRC synthesis bench with precision laboratory ovens and multiple temperature-controlled magnetic stirrers"
                      className="w-full h-full object-cover object-[center_52%]"
                    />
                  </div>
                  <p className="mt-2 text-xs text-[#CBD5E1] px-0.5">
                    Thermal conditioning &amp; polymer synthesis bay at MRC
                  </p>
                </div>

                <div className="mrc-glass-card p-2.5">
                  <div className="aspect-[4/3] overflow-hidden bg-[#031024] border border-white/12">
                    <ScientificImage
                      src={MRC_ASSETS.labLibrary}
                      alt="MRC reference library housing Solid State Ionics proceedings and experimental data charts"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="mt-2 text-xs text-[#CBD5E1] px-0.5">
                    Solid-State Ionics archive &amp; scholarly library
                  </p>
                </div>
              </div>

              {/* Research Philosophy Box */}
              <div className="mrc-glass-card p-7 border-l-2 border-l-[#22D3EE]">
                <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#22D3EE] mb-2">
                  Research Philosophy
                </p>
                <p className="font-serif text-base sm:text-lg leading-relaxed text-white">
                  “Scientific credibility rests on reproducible synthesis, disciplined impedance characterization, and open mentorship that empowers young researchers to solve real-world clean energy challenges.”
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
