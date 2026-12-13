import { useRef, useState } from 'react';
import { ArrowRight, Atom, Compass, Layers } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { MolecularLatticeCanvas, type LatticeMode } from './MolecularLatticeCanvas';
import { MagneticButton } from './MotionPrimitives';
import type { RoutePath } from '../hooks/useRouter';

interface HeroProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

const LATTICE_MODES: { id: LatticeMode; label: string; caption: string }[] = [
  {
    id: 'lattice',
    label: 'Crystal Lattice',
    caption: '3D crystalline host framework with interstitial coordination sites',
  },
  {
    id: 'transport',
    label: 'Ion Transport',
    caption: 'Solid-state Li⁺ / H⁺ migration pathways across bulk & grain boundaries',
  },
  {
    id: 'polymer',
    label: 'Polymer Matrix',
    caption: 'Segmental chain mobility coupled to coordinated ionic species',
  },
];

export function Hero({ onNavigate }: HeroProps) {
  const [latticeMode, setLatticeMode] = useState<LatticeMode>('lattice');
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallax = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const textParallax = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const currentCaption =
    LATTICE_MODES.find((m) => m.id === latticeMode)?.caption ?? '';

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#041326] text-white border-b border-white/10"
    >
      {/* Full-width Deep Navy Scientific Background with Coordinate Grid */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgParallax }}
        className="absolute inset-0 bg-scientific-grid-dark pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(10,102,194,0.28),transparent_60%),radial-gradient(ellipse_at_15%_85%,rgba(34,211,238,0.08),transparent_50%)] pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Left Column */}
          <motion.div
            style={prefersReduced ? undefined : { y: textParallax }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-px bg-[#22D3EE]" aria-hidden="true" />
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#93C5FD]">
                Materials Research Center · Coimbatore, India
              </p>
            </motion.div>

            <h1 className="font-serif font-bold text-white text-[clamp(2.25rem,4.6vw,3.85rem)] leading-[1.08] tracking-tight mb-6">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Advancing Materials.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[#CBD5E1]"
              >
                Enabling a Sustainable Future.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-xl font-normal text-[#E2E8F0] leading-relaxed mb-9 max-w-[54ch]"
            >
              Pioneering Excellence in Advanced Functional Materials, Solid-State Ionics and Clean Energy Technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <MagneticButton
                type="button"
                onClick={() => onNavigate('/', 'research-areas')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-medium text-[#041326] bg-white hover:bg-[#EAF6FF] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore Research</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => onNavigate('/', 'about-mrc')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-medium text-white bg-white/5 border border-white/25 hover:border-[#22D3EE]/70 hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>Discover MRC</span>
              </MagneticButton>
            </motion.div>

            {/* Subtle Institutional Discipline Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="mt-12 pt-7 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs"
            >
              <div className="flex items-start gap-2.5">
                <Atom className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Solid-State Ionics</p>
                  <p className="text-[#94A3B8] mt-0.5">Ionic conductivity &amp; interface physics</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Energy Storage Cells</p>
                  <p className="text-[#94A3B8] mt-0.5">Batteries, supercapacitors &amp; PEMFC</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-[11px] text-[#22D3EE] mt-0.5 shrink-0">EIS</span>
                <div>
                  <p className="font-semibold text-white">Impedance Spectroscopy</p>
                  <p className="text-[#94A3B8] mt-0.5">Precision dielectric &amp; Nyquist analysis</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive 3D Molecular & Particle Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-white/15 bg-[#061C38]/85 backdrop-blur-sm">
              {/* Viewport Header */}
              <div className="px-4 py-3 border-b border-white/12 flex items-center justify-between gap-2 text-[11px] font-mono text-[#94A3B8]">
                <span className="inline-flex items-center gap-2 text-[#E2E8F0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  3D MOLECULAR STRUCTURE MODEL
                </span>
                <span>INTERACTIVE</span>
              </div>

              {/* Interactive 3D Canvas */}
              <div className="relative h-[300px] sm:h-[360px] w-full overflow-hidden">
                <MolecularLatticeCanvas mode={latticeMode} />

                {/* Corner Coordinate Telemetry */}
                <div className="pointer-events-none absolute top-3 left-4 font-mono text-[10px] tracking-wider text-[#93C5FD]/75">
                  PHASE: SOLID-STATE IONICS
                </div>
                <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] tracking-wider text-[#94A3B8]">
                  MOVE POINTER TO ROTATE LATTICE
                </div>
              </div>

              {/* Interactive Model Mode Controls */}
              <div className="p-4 border-t border-white/12 bg-[#041326]/70 space-y-3">
                <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Select molecular model view">
                  {LATTICE_MODES.map((m) => {
                    const active = latticeMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setLatticeMode(m.id)}
                        className={`px-2.5 py-2 text-[11px] font-mono transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#0A66C2] text-white border-[#22D3EE]/60'
                            : 'bg-white/5 text-[#CBD5E1] border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {currentCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
