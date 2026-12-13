import { ArrowRight, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { ImageReveal, MagneticButton } from './MotionPrimitives';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface FounderProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
  asHero?: boolean;
}

export function Founder({ onNavigate, asHero = false }: FounderProps) {
  const HeadingTag = asHero ? 'h1' : 'h2';

  const handleViewDetails = () => {
    const el = document.getElementById('academic-career');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onNavigate) {
      onNavigate('/founder');
    }
  };

  return (
    <section
      id="founder"
      className="relative bg-[linear-gradient(135deg,#0B2D6B_0%,#0A4DBB_55%,#1677FF_100%)] bg-gradient-to-br from-[#F8F7F2] via-[#F5F2EA] to-[#ECE6D8] text-[#252525] border-b border-[#E8E5DD] pt-10 pb-12 lg:pt-14 lg:pb-14 scroll-mt-[76px] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Large Original Portrait with Curved Forest-Sage & Gold Architectural Backdrop */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <ImageReveal eager={asHero} className="relative w-full max-w-[340px]">
              {/* Subtle curved sage-forest architectural accent behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -left-4 bottom-0 top-10 right-6 bg-[#1E3A2F] rounded-tr-[130px]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-1 bottom-2 top-7 right-3 border-t-2 border-r-2 border-[#A88954]/60 rounded-tr-[130px] pointer-events-none"
              />

              <div className="relative z-10 aspect-[3/3.6] overflow-hidden rounded-tr-[120px] border border-[#E8E5DD] bg-[#EAE6DC]">
                <ScientificImage
                  src={MRC_ASSETS.founderPhoto}
                  alt="Prof. S. Selvasekarapandian, Founder & Director of Materials Research Center, Coimbatore"
                  className="w-full h-full object-cover object-top scale-[1.02]"
                  eager={asHero}
                />
              </div>
            </ImageReveal>
          </div>

          {/* CENTER: Editorial Name, Designations, Bio & Action Buttons */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={asHero ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="w-6 h-px bg-[#A88954]" aria-hidden="true" />
              <p className="text-[11px] font-mono font-medium tracking-[0.18em] uppercase text-[#A88954]">
                FOUNDER &amp; DIRECTOR
              </p>
            </motion.div>

            <motion.div
              initial={asHero ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeadingTag className="font-serif font-semibold text-[#252525] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] tracking-tight">
                Prof. S.
                <br />
                Selvasekarapandian
              </HeadingTag>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#252525]">
                Materials Research Center, Coimbatore
              </p>
            </motion.div>

            <motion.div
              initial={asHero ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="pl-3.5 border-l-2 border-[#A88954] space-y-0.5 text-sm"
            >
              <p className="font-semibold text-[#252525]">
                Emeritus Professor (Honorary)
              </p>
              <p className="text-[#77746D]">Department of Physics</p>
              <p className="text-[#77746D]">Bharathiar University, Coimbatore.</p>
            </motion.div>

            <motion.p
              initial={asHero ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm text-[#252525]/85 italic leading-relaxed max-w-[46ch]"
            >
              A distinguished researcher in materials science with significant contributions to solid-state ionics and functional materials.
            </motion.p>

            <motion.div
              initial={asHero ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="pt-1 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                type="button"
                onClick={handleViewDetails}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-[#F8F7F2] bg-[#1E3A2F] hover:bg-[#A88954] rounded-[4px] transition-colors cursor-pointer"
              >
                <span>View Detailed Profile</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </MagneticButton>

              {onNavigate && (
                <MagneticButton
                  type="button"
                  onClick={() => onNavigate('/research')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-medium text-[#252525] bg-[#FFFFFF] border border-[#DDD7CB] hover:border-[#A88954] rounded-[4px] transition-colors cursor-pointer"
                >
                  <span>Explore Research</span>
                </MagneticButton>
              )}
            </motion.div>
          </div>

          {/* RIGHT: Floating Academic Qualifications Card */}
          <motion.div
            initial={asHero ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-[#FFFFFF]/95 border border-[#E8E5DD] rounded-[6px] p-5 sm:p-6 shadow-[0_10px_28px_rgba(37,37,37,0.05)]">
              <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-[#E8E5DD]">
                <GraduationCap
                  className="w-5 h-5 text-[#A88954] shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-serif font-semibold text-base text-[#252525]">
                  Academic Qualifications
                </h2>
              </div>

              <ol className="relative pl-4 border-l border-[#E8E5DD] space-y-5">
                {FOUNDER_PROFILE.qualifications.map((qual) => (
                  <li key={qual.degree} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#A88954] ring-4 ring-[#FFFFFF]"
                    />
                    <p className="font-semibold text-sm text-[#252525]">
                      {qual.degree}
                    </p>
                    <p className="text-xs text-[#77746D] leading-relaxed mt-0.5">
                      {qual.institution} ({qual.period})
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
