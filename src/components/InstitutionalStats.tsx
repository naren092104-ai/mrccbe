import { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  FlaskConical,
  GraduationCap,
  Layers,
  Microscope,
  Pause,
  Play,
  Presentation,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

interface AwardCard {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
}

const AWARDS_AND_RECOGNITIONS: AwardCard[] = [
  {
    id: 'gold-medal',
    src: MRC_ASSETS.founderGoldMedal,
    title: 'Dr. Radhakrishnan Gold Medal Award',
    subtitle: 'GEPRA, New Delhi · 2014',
    alt: 'Prof. Dr. S. Selvasekarapandian holding the Dr. Radhakrishnan Gold Medal Award, commemorative shield, and citation',
  },
  {
    id: 'science-day-2026',
    src: MRC_ASSETS.founderCertificate,
    title: 'National Science Day Certificate of Appreciation',
    subtitle: "World's Top 2% Scientists · Bharathiar University",
    alt: "Bharathiar University National Science Day 2026 Certificate of Appreciation presented to Dr. S. Selvasekarapandian for listing among The World's Top 2% Scientists",
  },
  {
    id: 'gold-medal-citation',
    src: MRC_ASSETS.founderAwardCert2014,
    title: 'Dr. Radhakrishnan Gold Medal Citation',
    subtitle: '20th National Seminar · 6th September 2014, Chennai',
    alt: 'Official citation for the Dr. Radhakrishnan Gold Medal Award presented to Prof. Dr. S. Selvasekarapandian in Chennai',
  },
  {
    id: 'seminar-ceremony',
    src: MRC_ASSETS.founderAwardCeremony,
    title: 'National Seminar Award Ceremony',
    subtitle: 'Contribution to Education & National Development',
    alt: 'Prof. S. Selvasekarapandian receiving the Dr. Radhakrishnan Gold Medal Award on stage',
  },
  {
    id: 'kalam-visit',
    src: MRC_ASSETS.founderAbdulKalam,
    title: 'Scientific Interaction with Dr. A.P.J. Abdul Kalam',
    subtitle: 'Laboratory Instrumentation Demonstration',
    alt: 'Archival laboratory photograph of Prof. S. Selvasekarapandian demonstrating experimental apparatus to Dr. A.P.J. Abdul Kalam',
  },
  {
    id: 'awards-cabinet',
    src: MRC_ASSETS.labAwardsShowcase,
    title: 'International Conferences & Honors Showcase',
    subtitle: 'Materials Research Center, Coimbatore',
    alt: 'Display cabinet featuring international conference photographs and academic recognitions at MRC Coimbatore',
  },
];

const ACADEMIC_ACHIEVEMENTS = [
  { value: 409, suffix: '', label: 'Research Publications', icon: BookOpen },
  { value: 34, suffix: '', label: 'Ph.D. Candidates Guided', icon: GraduationCap },
  { value: 36, suffix: '', label: 'M.Phil. Candidates Guided', icon: Layers },
  { value: 36, suffix: ' Years', label: 'Research Experience', icon: FlaskConical },
  { value: 37, suffix: ' Years', label: 'Teaching Experience', icon: Users },
] as const;

export function InstitutionalStats() {
  const [isPaused, setIsPaused] = useState(false);
  const [lightbox, setLightbox] = useState<AwardCard | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightbox]);

  return (
    <section
      id="academic-achievements"
      aria-label="Academic Achievements, Career and Awards"
      className="bg-[#F8F7F2] border-b border-[#E8E5DD] py-14 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Subtle Gold Rules */}
        <Reveal>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-px bg-[#A88954]" aria-hidden="true" />
              <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#A88954]">
                ACADEMIC EXCELLENCE
              </p>
              <span className="w-8 h-px bg-[#A88954]" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-center gap-4">
              <svg
                aria-hidden="true"
                viewBox="0 0 28 36"
                className="w-6 h-8 text-[#A88954] shrink-0 hidden sm:block"
                fill="none"
              >
                <path
                  d="M22 32C12 28 7 18 10 4M12 26C8 24 5 20 5 16M10 19C6 16 4 12 6 8M11 12C8 9 8 5 11 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl">
                Academic Achievements
              </h2>
              <svg
                aria-hidden="true"
                viewBox="0 0 28 36"
                className="w-6 h-8 text-[#A88954] shrink-0 hidden sm:block -scale-x-100"
                fill="none"
              >
                <path
                  d="M22 32C12 28 7 18 10 4M12 26C8 24 5 20 5 16M10 19C6 16 4 12 6 8M11 12C8 9 8 5 11 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Unified Horizontal Statistics Strip */}
          <div className="bg-[#FFFFFF] border border-[#E8E5DD] rounded-[6px] px-6 py-7 sm:px-8 shadow-[0_6px_24px_rgba(37,37,37,0.03)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 lg:divide-x divide-[#E8E5DD]">
              {ACADEMIC_ACHIEVEMENTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-start gap-3.5 ${
                      idx === 0 ? 'lg:pr-4' : 'lg:pl-5 lg:pr-4'
                    } ${idx === ACADEMIC_ACHIEVEMENTS.length - 1 ? 'lg:pr-0' : ''}`}
                  >
                    <Icon
                      className="w-5 h-5 text-[#A88954] stroke-[1.6] shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-serif font-semibold text-2xl sm:text-[1.85rem] text-[#252525] leading-none">
                        <AnimatedCounter target={item.value} suffix={item.suffix} />
                      </p>
                      <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#77746D] leading-snug">
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bottom Split: Academic Career (Left) + Awards & Recognitions (Right) */}
        <Reveal delay={0.08}>
          <div
            id="academic-career"
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-[84px]"
          >
            {/* LEFT: Academic Career Card */}
            <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8E5DD] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-[#E8E5DD]">
                  <Calendar
                    className="w-5 h-5 text-[#A88954] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif font-semibold text-xl text-[#252525]">
                    Academic Career
                  </h3>
                </div>

                <ol className="relative pl-5 border-l border-[#E8E5DD] space-y-5 pb-6 border-b border-b-[#E8E5DD]/0">
                  {FOUNDER_PROFILE.qualifications.map((qual) => (
                    <li key={qual.degree} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#A88954] ring-4 ring-[#FFFFFF]"
                      />
                      <p className="font-mono text-xs text-[#A88954] tabular-nums">
                        {qual.period}
                      </p>
                      <p className="font-serif font-semibold text-base text-[#252525] mt-0.5">
                        {qual.degree}
                      </p>
                      <p className="text-xs sm:text-sm text-[#77746D] mt-0.5">
                        {qual.institution}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-5 border-t border-[#E8E5DD] space-y-4">
                <div className="flex items-start gap-3">
                  <Microscope
                    className="w-5 h-5 text-[#A88954] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-serif font-semibold text-sm text-[#252525]">
                      36 Years
                    </p>
                    <p className="text-xs text-[#77746D]">Research Experience</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Presentation
                    className="w-5 h-5 text-[#A88954] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-serif font-semibold text-sm text-[#252525]">
                      37 Years
                    </p>
                    <p className="text-xs text-[#77746D]">Teaching Experience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Awards & Recognitions Slow Continuous Marquee */}
            <div className="lg:col-span-8 min-w-0 bg-[#FFFFFF] border border-[#E8E5DD] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#E8E5DD]">
                  <div className="flex items-center gap-2.5">
                    <Trophy
                      className="w-5 h-5 text-[#A88954] shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif font-semibold text-xl text-[#252525]">
                      Awards &amp; Recognitions
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? 'Resume scrolling awards' : 'Pause scrolling awards'}
                    aria-pressed={isPaused}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#E8E5DD] text-[11px] font-medium text-[#77746D] hover:border-[#A88954] hover:text-[#252525] transition-colors cursor-pointer shrink-0"
                  >
                    {isPaused ? (
                      <>
                        <Play className="w-3 h-3 text-[#A88954]" aria-hidden="true" />
                        <span>Resume</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-3 h-3 text-[#A88954]" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="awards-marquee-viewport relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#FFFFFF] to-transparent z-10"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#FFFFFF] to-transparent z-10"
                  />

                  <div
                    className={`awards-marquee-track ${
                      isPaused || lightbox ? 'awards-marquee-paused' : ''
                    }`}
                  >
                    {[false, true].map((isClone) => (
                      <div
                        key={isClone ? 'clone' : 'primary'}
                        aria-hidden={isClone || undefined}
                        className="flex shrink-0"
                      >
                        {AWARDS_AND_RECOGNITIONS.map((award) => (
                          <div
                            key={`${isClone ? 'clone' : 'primary'}-${award.id}`}
                            className="shrink-0 w-[235px] sm:w-[252px] pr-5 flex"
                          >
                            <button
                              type="button"
                              tabIndex={isClone ? -1 : undefined}
                              onClick={() => setLightbox(award)}
                              className="w-full group text-left bg-[#F8F7F2]/60 border border-[#E8E5DD] hover:border-[#A88954] rounded-[4px] p-3.5 transition-colors cursor-pointer flex flex-col justify-between"
                            >
                              <div>
                                <div className="aspect-[4/3] w-full overflow-hidden border border-[#E8E5DD] bg-[#FFFFFF] mb-3.5">
                                  <ScientificImage
                                    src={award.src}
                                    alt={isClone ? '' : award.alt}
                                    eager
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                                  />
                                </div>
                                <p className="font-serif font-semibold text-sm text-[#252525] leading-snug group-hover:text-[#A88954] transition-colors">
                                  {award.title}
                                </p>
                                <p className="mt-1.5 text-xs text-[#77746D] leading-relaxed">
                                  {award.subtitle}
                                </p>
                              </div>
                              <div className="mt-3 w-8 h-[2px] bg-[#A88954]/60 group-hover:w-12 transition-all" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8E5DD] flex items-center justify-between gap-4 text-xs text-[#77746D]">
                <span>
                  Hover or select any award card to inspect the full photograph &amp; citation.
                </span>
                <span className="font-mono text-[11px] text-[#A88954] shrink-0">
                  {AWARDS_AND_RECOGNITIONS.length} Honours
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          className="fixed inset-0 z-50 bg-[#252525]/88 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E8E5DD] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#E8E5DD] flex items-center justify-between gap-4">
              <p className="font-serif font-semibold text-sm sm:text-base text-[#252525] truncate">
                {lightbox.title}
              </p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close award preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#77746D] hover:text-[#252525] hover:bg-[#F8F7F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#F8F7F2] overflow-auto flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E8E5DD] text-xs sm:text-sm text-[#77746D]">
              {lightbox.alt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
