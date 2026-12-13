import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { AnimatedCounter, ImageReveal, MagneticButton } from './MotionPrimitives';
import { MrcLogo } from './MrcLogo';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface FounderProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
  asHero?: boolean;
}

type ModalMedia = {
  src: string;
  title: string;
  alt: string;
} | null;

export function Founder({ onNavigate, asHero = false }: FounderProps) {
  const [modalMedia, setModalMedia] = useState<ModalMedia>(null);

  useEffect(() => {
    if (!modalMedia) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalMedia(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [modalMedia]);

  const metrics = [
    { value: 409, label: 'Research Publications' },
    { value: 34, label: 'Ph.D. Candidates Guided' },
    { value: 36, label: 'M.Phil. Candidates Guided' },
    { value: 36, label: 'Years Research Experience' },
    { value: 37, label: 'Years Teaching Experience' },
  ];

  const HeadingTag = asHero ? 'h1' : 'h2';

  return (
    <section
      id="founder"
      className="bg-[#061D35] text-white border-b border-[#092D50] py-12 sm:py-16 lg:py-20 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Institutional Masthead Strip when Section 1 is the Homepage Opening */}
        {asHero && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-10 border-b border-white/15"
          >
            <div className="flex items-center gap-3.5">
              <MrcLogo size="md" onDark />
              <div>
                <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#00A6C7]">
                  MATERIALS RESEARCH CENTER (MRC) · COIMBATORE, INDIA
                </p>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-0.5">
                  Advancing Functional Materials, Solid-State Ionics &amp; Clean Energy Storage
                </p>
              </div>
            </div>

            <span className="text-[11px] font-mono tracking-[0.16em] uppercase text-white/70">
              FOUNDER &amp; DIRECTOR PROFILE
            </span>
          </motion.div>
        )}

        {/* Primary Asymmetric Editorial Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Prominent Original Founder Portrait */}
          <div className="lg:col-span-5">
            <ImageReveal>
              <figure className="border border-white/20 bg-[#092D50]/55 p-3 sm:p-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#061D35] border border-white/15">
                  <ScientificImage
                    src={MRC_ASSETS.founderPhoto}
                    alt="Prof. S. Selvasekarapandian, Founder & Director of Material Research Center (MRC), Coimbatore"
                    className="w-full h-full object-cover object-top scale-[1.02]"
                    eager={asHero}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061D35]/85 to-transparent"
                  />
                </div>
                <figcaption className="pt-4 pb-1 px-1">
                  <p className="font-serif font-bold text-lg text-white">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-xs font-mono tracking-wider uppercase text-[#00A6C7] mt-1">
                    Founder &amp; Director · Material Research Center (MRC)
                  </p>
                </figcaption>
              </figure>
            </ImageReveal>
          </div>

          {/* RIGHT: Editorial Biography, Qualifications, Specializations & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <motion.div
              initial={asHero ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#00A6C7] mb-3">
                Academic Leadership · Founder Introduction
              </p>

              <HeadingTag className="font-serif font-bold text-white text-[clamp(2.1rem,4.2vw,3.45rem)] leading-[1.08] tracking-tight">
                {FOUNDER_PROFILE.name}
              </HeadingTag>

              <div className="mt-5 pl-4 border-l-2 border-[#00A6C7] space-y-1.5 text-sm sm:text-base text-[#E2E8F0]">
                <p className="font-semibold text-white">
                  Founder &amp; Director, Material Research Center (MRC)
                </p>
                <p className="font-medium text-[#00A6C7]">
                  Emeritus Professor (Honorary), Department of Physics
                </p>
                <p className="text-[#CBD5E1]">
                  Bharathiar University, Coimbatore, Tamil Nadu, India
                </p>
              </div>

              <p className="mt-6 text-base sm:text-[1.05rem] text-[#CBD5E1] leading-relaxed max-w-[62ch]">
                With 36 years of scientific research experience and 37 years of university teaching experience, Prof. S. Selvasekarapandian founded Material Research Center (MRC) in Coimbatore to advance fundamental solid-state ionics, functional polymers, radiation physics, crystal growth, and clean energy storage—having guided 34 Ph.D. and 36 M.Phil. scholars while authoring 409 peer-reviewed research publications.
              </p>

              {/* Primary Navigation CTAs */}
              {onNavigate && (
                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <MagneticButton
                    type="button"
                    onClick={() => onNavigate('/', 'research-areas')}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#061D35] bg-white hover:bg-[#F4F7FA] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore Research Expertise</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </MagneticButton>

                  <MagneticButton
                    type="button"
                    onClick={() => onNavigate('/', 'about-mrc')}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-transparent border border-white/35 hover:border-[#00A6C7] hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4 shrink-0 text-[#00A6C7]" aria-hidden="true" />
                    <span>About MRC</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => onNavigate('/publications')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-[0.14em] text-[#00A6C7] hover:text-white transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>409 Publications</span>
                  </button>
                </div>
              )}
            </motion.div>

            {/* Educational Qualifications & Research Specialization */}
            <div className="pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap
                    className="w-4 h-4 text-[#00A6C7]"
                    aria-hidden="true"
                  />
                  <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-white">
                    Educational Qualifications
                  </h2>
                </div>

                <div className="space-y-4">
                  {FOUNDER_PROFILE.qualifications.map((qual) => (
                    <div
                      key={qual.degree}
                      className="border-b border-white/12 pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-serif font-bold text-base text-white">
                          {qual.degree}
                        </p>
                        <span className="font-mono text-xs text-[#00A6C7] tabular-nums">
                          {qual.period}
                        </span>
                      </div>
                      <p className="text-sm text-[#CBD5E1] mt-0.5">
                        {qual.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-white mb-4">
                  Research Specialization
                </h2>
                <ul className="space-y-2 text-sm text-[#CBD5E1]">
                  {FOUNDER_PROFILE.fieldsOfResearch.map((field) => (
                    <li key={field} className="flex items-start gap-2.5">
                      <span className="text-[#00A6C7] font-mono text-xs mt-1">
                        —
                      </span>
                      <span>{field}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* National Science Day 2026 Certificate Callout */}
            <div className="border border-white/15 bg-[#092D50]/45 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#00A6C7]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>National Science Day 2026 Recognition</span>
                </div>
                <p className="font-serif font-bold text-base text-white">
                  {FOUNDER_PROFILE.recognition.citation}
                </p>
                <p className="text-xs text-[#CBD5E1]">
                  {FOUNDER_PROFILE.recognition.issuer} · {FOUNDER_PROFILE.recognition.date}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setModalMedia({
                    src: MRC_ASSETS.founderCertificate,
                    title: `${FOUNDER_PROFILE.recognition.title} — ${FOUNDER_PROFILE.name}`,
                    alt: "Bharathiar University National Science Day 2026 Certificate of Appreciation presented to Dr. S. Selvasekarapandian for being listed among The World's Top 2% Scientists (Career Scientist)",
                  })
                }
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider bg-white text-[#061D35] hover:bg-[#F4F7FA] transition-colors cursor-pointer self-start sm:self-center"
              >
                <span>View Certificate</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Verified Academic Contributions Strip Anchoring Section 1 */}
        <div className="mt-12 pt-10 border-t border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#00A6C7]">
              Verified Academic Contributions
            </p>
            <p className="text-xs font-mono text-white/65">
              PROF. S. SELVASEKARAPANDIAN · MRC COIMBATORE
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {metrics.map((m, idx) => (
              <div
                key={m.label}
                className={`py-4 lg:py-1 ${
                  idx === 0 ? 'col-span-2 sm:col-span-1 lg:pr-8' : 'lg:px-8'
                } ${idx === metrics.length - 1 ? 'lg:pr-0' : ''}`}
              >
                <p className="font-serif font-bold text-4xl sm:text-5xl text-white leading-none">
                  <AnimatedCounter target={m.value} />
                </p>
                <p className="mt-3 text-xs sm:text-sm font-medium text-[#CBD5E1] leading-snug max-w-[18ch]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {modalMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalMedia.title}
          className="fixed inset-0 z-50 bg-[#061D35]/92 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalMedia(null)}
        >
          <div
            className="bg-white border border-[#DDE5EE] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#DDE5EE] flex items-center justify-between gap-4">
              <p className="font-serif font-bold text-sm sm:text-base text-[#061D35] truncate">
                {modalMedia.title}
              </p>
              <button
                type="button"
                onClick={() => setModalMedia(null)}
                aria-label="Close preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#4A5B6E] hover:text-[#061D35] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#061D35] overflow-auto flex items-center justify-center">
              <img
                src={modalMedia.src}
                alt={modalMedia.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#F4F7FA] border-t border-[#DDE5EE] text-xs sm:text-sm text-[#4A5B6E]">
              {modalMedia.alt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
