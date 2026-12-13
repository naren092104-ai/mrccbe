import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  History,
  X,
} from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface FounderProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

type ModalMedia = {
  src: string;
  title: string;
  alt: string;
} | null;

export function Founder({ onNavigate }: FounderProps) {
  const [modalMedia, setModalMedia] = useState<ModalMedia>(null);

  useEffect(() => {
    if (!modalMedia) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalMedia(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [modalMedia]);

  const numericMetrics = [
    { value: 409, label: 'Research Publications' },
    { value: 34, label: 'Ph.D. Scholars Guided' },
    { value: 36, label: 'M.Phil. Scholars Guided' },
    { value: 36, label: 'Years Research Exp.' },
    { value: 37, label: 'Years Teaching Exp.' },
  ];

  return (
    <section
      id="founder"
      className="bg-[#041326] text-white border-b border-white/10 py-16 lg:py-24 scroll-mt-[72px] relative overflow-hidden"
    >
      {/* Subtle Blue Ambient Architectural Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_35%,rgba(10,102,194,0.32),transparent_55%),radial-gradient(ellipse_at_85%_80%,rgba(34,211,238,0.08),transparent_50%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scientific-grid-dark opacity-60 pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#22D3EE] mb-2">
                Academic Leadership · Distinguished Scientist
              </p>
              <h2 className="font-serif font-bold text-white text-2xl sm:text-3xl lg:text-[2.35rem] leading-tight">
                Founder &amp; Director
              </h2>
            </div>
            <p className="text-xs font-mono text-[#93C5FD] tracking-wider uppercase">
              Material Research Center · Coimbatore
            </p>
          </div>

          {/* Editorial Leadership Split Panel */}
          <div className="border border-white/15 bg-[#061A35]/90 backdrop-blur-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/15">
              {/* LEFT: Large Original Founder Photograph in Deep Navy Gallery Frame */}
              <div className="lg:col-span-5 p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col items-center justify-center relative bg-[radial-gradient(circle_at_50%_42%,rgba(10,102,194,0.38),rgba(4,19,38,0.92)_75%)]">
                {/* Outer Double-Rule Museum Portrait Frame */}
                <div className="w-full max-w-[350px] p-2.5 border border-[#93C5FD]/35 bg-[#041326] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                  <div className="p-1.5 border border-white/15 bg-[#072A54]">
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#072A54]">
                      <ScientificImage
                        src={MRC_ASSETS.founderPhoto}
                        alt="Prof. S. Selvasekarapandian, Founder & Director of Material Research Center (MRC), Coimbatore"
                        className="w-full h-full object-cover object-top"
                      />
                      {/* Subtle edge vignette around the frame border without obscuring facial features */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(4,19,38,0.45)]"
                      />
                    </div>
                  </div>

                  {/* Engraved Plaque Caption */}
                  <div className="pt-3.5 pb-1.5 px-2 text-center border-t border-white/10 mt-2.5">
                    <p className="font-serif font-bold text-base text-white tracking-tight">
                      {FOUNDER_PROFILE.name}
                    </p>
                    <p className="text-[11px] font-mono tracking-[0.12em] uppercase text-[#22D3EE] mt-1">
                      Founder &amp; Director · MRC Coimbatore
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT: Full Name, Academic Designations, Biography, Qualifications & Specializations */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-white text-[#0F1D2E]">
                <div>
                  <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#0A66C2] mb-2">
                    Emeritus Professor (Honorary) · Solid-State Ionics
                  </p>

                  <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#072A54] leading-tight">
                    {FOUNDER_PROFILE.name}
                  </h3>

                  <div className="mt-4 pl-4 border-l-2 border-[#0A66C2] space-y-1 text-sm sm:text-base">
                    <p className="font-semibold text-[#072A54]">
                      Emeritus Professor (Honorary)
                    </p>
                    <p className="text-[#475569]">
                      Department of Physics, Bharathiar University, Coimbatore
                    </p>
                    <p className="font-semibold text-[#0A66C2]">
                      Founder &amp; Director, Material Research Center (MRC)
                    </p>
                  </div>

                  <p className="mt-6 text-base text-[#0F1D2E] leading-relaxed">
                    With 36 years of scientific research experience and 37 years of university teaching experience, Prof. S. Selvasekarapandian has mentored 34 Ph.D. candidates and 36 M.Phil. candidates while authoring 409 peer-reviewed research publications across solid-state ionics, functional polymers, radiation physics, crystal growth, and clean energy materials.
                  </p>

                  {/* Verified Metrics Strip */}
                  <div className="mt-7 grid grid-cols-2 sm:grid-cols-5 border-t border-l border-[#D8E2EC]">
                    {numericMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 border-r border-b border-[#D8E2EC] bg-[#F8FAFC]"
                      >
                        <p className="font-mono text-2xl font-bold text-[#072A54]">
                          <AnimatedCounter target={m.value} />
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#475569] leading-snug">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Educational Qualifications */}
                  <div className="mt-7 pt-6 border-t border-[#D8E2EC]">
                    <div className="flex items-center gap-2 mb-3.5">
                      <GraduationCap
                        className="w-4 h-4 text-[#0A66C2]"
                        aria-hidden="true"
                      />
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#072A54]">
                        Educational Qualifications
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {FOUNDER_PROFILE.qualifications.map((qual) => (
                        <div
                          key={qual.degree}
                          className="p-4 bg-[#F8FAFC] border border-[#D8E2EC]"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-serif font-bold text-base text-[#072A54]">
                              {qual.degree}
                            </p>
                            <span className="font-mono text-xs text-[#0A66C2] tabular-nums whitespace-nowrap">
                              {qual.period}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#475569]">
                            {qual.institution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Research Specialization */}
                  <div className="mt-7 pt-6 border-t border-[#D8E2EC]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#072A54]">
                        Fields of Research Specialization
                      </h4>
                      {onNavigate && (
                        <button
                          type="button"
                          onClick={() => onNavigate('/publications')}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A66C2] hover:text-[#072A54] transition-colors cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>409 Publications Archive</span>
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {FOUNDER_PROFILE.fieldsOfResearch.map((field) => (
                        <span
                          key={field}
                          className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-[#EAF6FF]/65 text-[#072A54] border border-[#0A66C2]/20"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Archival Recognition & Heritage Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-white text-[#0F1D2E]">
              {/* Bharathiar University National Science Day 2026 Certificate */}
              <div className="lg:col-span-6 p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-[#D8E2EC] bg-[#F8FAFC] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-[#1E8E43]" aria-hidden="true" />
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#072A54]">
                      Global Scientific Recognition
                    </h4>
                  </div>
                  <p className="font-serif font-bold text-lg text-[#072A54]">
                    {FOUNDER_PROFILE.recognition.citation}
                  </p>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    {FOUNDER_PROFILE.recognition.title} · {FOUNDER_PROFILE.recognition.issuer} ({FOUNDER_PROFILE.recognition.date})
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
                  className="mt-5 group block w-full text-left border border-[#D8E2EC] bg-white p-2.5 hover:border-[#0A66C2] transition-colors cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F8FAFC]">
                    <ScientificImage
                      src={MRC_ASSETS.founderCertificate}
                      alt="Bharathiar University National Science Day 2026 Certificate of Appreciation"
                      className="w-full h-full object-contain bg-white"
                    />
                  </div>
                  <div className="mt-2.5 px-1 flex items-center justify-between text-xs font-medium text-[#072A54] group-hover:text-[#0A66C2]">
                    <span>Inspect Official Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Historic Scientific Visit Photograph with Dr. A.P.J. Abdul Kalam */}
              <div className="lg:col-span-6 p-7 sm:p-9 bg-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <History className="w-4 h-4 text-[#0A66C2]" aria-hidden="true" />
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#072A54]">
                      Archival Scientific Heritage
                    </h4>
                  </div>
                  <p className="font-serif font-bold text-lg text-[#072A54]">
                    Demonstrating Research Instrumentation to Dr. A.P.J. Abdul Kalam
                  </p>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Original archival laboratory photograph documenting scientific apparatus demonstration with former President of India and distinguished aerospace scientist Dr. A.P.J. Abdul Kalam.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setModalMedia({
                      src: MRC_ASSETS.founderAbdulKalam,
                      title: 'Archival Photograph — Prof. S. Selvasekarapandian & Dr. A.P.J. Abdul Kalam',
                      alt: 'Archival laboratory photograph showing Prof. S. Selvasekarapandian demonstrating experimental apparatus to Dr. A.P.J. Abdul Kalam',
                    })
                  }
                  className="mt-5 group block w-full text-left border border-[#D8E2EC] bg-[#F8FAFC] p-2.5 hover:border-[#0A66C2] transition-colors cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#041326]">
                    <ScientificImage
                      src={MRC_ASSETS.founderAbdulKalam}
                      alt="Archival photograph of Prof. S. Selvasekarapandian with Dr. A.P.J. Abdul Kalam in the research laboratory"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-2.5 px-1 flex items-center justify-between text-xs font-medium text-[#072A54] group-hover:text-[#0A66C2]">
                    <span>View Archival Photograph</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Accessible Lightbox Modal */}
      {modalMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalMedia.title}
          className="fixed inset-0 z-50 bg-[#041326]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalMedia(null)}
        >
          <div
            className="bg-white border border-[#D8E2EC] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#D8E2EC] flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#072A54] truncate">
                {modalMedia.title}
              </p>
              <button
                type="button"
                onClick={() => setModalMedia(null)}
                aria-label="Close preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#475569] hover:text-[#072A54] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#F8FAFC] overflow-auto flex items-center justify-center">
              <img
                src={modalMedia.src}
                alt={modalMedia.alt}
                className="max-h-[76vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
