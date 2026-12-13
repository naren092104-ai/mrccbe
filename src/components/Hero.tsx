import { useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { MRC_ASSETS } from '../lib/constants';
import { ImageReveal, MagneticButton } from './MotionPrimitives';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface HeroProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      ref={heroRef}
      className="relative bg-white border-b border-[#DDE5EE] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-6 h-[2px] bg-[#1477B8]" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-mono font-medium tracking-[0.18em] uppercase text-[#1477B8]">
                MATERIALS RESEARCH CENTER | COIMBATORE, INDIA
              </p>
            </motion.div>

            <h1 className="font-serif font-bold text-[#061D35] text-[clamp(2.35rem,4.6vw,3.95rem)] leading-[1.06] tracking-tight mb-6">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Advancing Materials.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[#092D50]"
              >
                Shaping a Sustainable Future.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg lg:text-[1.15rem] text-[#4A5B6E] leading-relaxed mb-9 max-w-[50ch]"
            >
              Exploring advanced functional materials, solid-state ionics and next-generation energy storage through scientific research and innovation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <MagneticButton
                type="button"
                onClick={() => onNavigate('/', 'research-areas')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore Research</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => onNavigate('/', 'about-mrc')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-medium text-[#092D50] bg-white border border-[#092D50] hover:bg-[#F4F7FA] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Discover MRC</span>
              </MagneticButton>
            </motion.div>

            {/* Minimal Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 pt-6 border-t border-[#DDE5EE] flex items-center justify-between text-xs text-[#4A5B6E]"
            >
              <a
                href="#about-mrc"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'about-mrc');
                }}
                className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em] text-[#092D50] hover:text-[#1477B8] transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5 text-[#00A6C7]" aria-hidden="true" />
                <span>Scroll to Explore</span>
              </a>
              <span className="font-mono hidden sm:inline text-[#4A5B6E]">
                SOLID-STATE IONICS · ELECTROCHEMISTRY
              </span>
            </motion.div>
          </div>

          {/* Authentic Scientific Laboratory Photography Composition */}
          <div className="lg:col-span-6">
            <ImageReveal delay={0.1}>
              <div className="relative border border-[#DDE5EE] bg-[#061D35] overflow-hidden">
                <motion.div
                  style={prefersReduced ? undefined : { y: photoY }}
                  className="aspect-[4/4.6] sm:aspect-[16/13] lg:aspect-[4/4.3] overflow-hidden"
                >
                  <ScientificImage
                    src={MRC_ASSETS.labImpedanceWorkstation}
                    alt="Electrochemical Impedance Spectroscopy analyzer and data acquisition workstation at Materials Research Center, Coimbatore"
                    className="w-full h-full object-cover object-[center_58%]"
                    eager
                  />
                </motion.div>

                {/* Subtle Deep Navy / Scientific Blue Optical Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D35]/90 via-[#092D50]/15 to-[#1477B8]/10"
                />

                {/* Editorial Photographic Plaque */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-1">
                      On-Site Instrumentation · Coimbatore
                    </p>
                    <p className="font-serif text-base sm:text-lg font-semibold leading-snug">
                      Electrochemical Impedance &amp; Thermal Characterization Laboratory
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-white/80 shrink-0">
                    FIG. 01
                  </span>
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
