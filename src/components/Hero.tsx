import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { MRC_ASSETS } from '../lib/constants';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface HeroProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="bg-white border-b border-[#D8E2EC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9] mb-4">
              Materials Research Center · Coimbatore, Tamil Nadu
            </p>

            <h1 className="font-serif font-bold text-[#073B70] text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.15] tracking-tight mb-5">
              Advancing Materials.
              <br />
              Empowering Clean Energy.
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#142233] leading-snug mb-4 max-w-[46ch]">
              Pioneering Excellence in Advanced Functional Materials &amp; Clean Energy Technologies.
            </p>

            <p className="text-base text-[#475569] leading-relaxed mb-8 max-w-[56ch]">
              Empowering Next-Generation Energy Storage Solutions Through Precision Characterization &amp; Cutting-Edge Research.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/', 'research-areas')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#073B70] hover:bg-[#064A89] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore Our Research</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#073B70] bg-white border border-[#073B70] hover:bg-[#EAF6FF] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Contact Our Laboratory</span>
              </button>
            </div>
          </motion.div>

          {/* Documentary Scientific Laboratory Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] border border-[#D8E2EC] bg-[#F7FAFC] overflow-hidden">
              <ScientificImage
                src={MRC_ASSETS.heroLab}
                alt="Materials Research Center electrochemical characterization and solid-state energy storage laboratory"
                className="w-full h-full object-cover"
                eager
              />
            </div>
            <p className="mt-2.5 text-xs font-serif italic text-[#475569]">
              Fig. 1 — Solid-state ionics, electrochemical characterization, and next-generation battery research environment.
            </p>
          </motion.div>
        </div>

        {/* Full-Width Institutional Credential Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#D8E2EC] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#073B70]">
              409
            </p>
            <p className="mt-1 text-sm text-[#475569]">Research Publications</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#073B70]">
              36 Years
            </p>
            <p className="mt-1 text-sm text-[#475569]">Scientific Research Legacy</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#073B70]">
              70+
            </p>
            <p className="mt-1 text-sm text-[#475569]">Ph.D. &amp; M.Phil Scholars Guided</p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#239447]">
              5 Core Areas
            </p>
            <p className="mt-1 text-sm text-[#475569]">Clean Energy &amp; Solid-State Ionics</p>
          </div>
        </div>
      </div>
    </section>
  );
}
