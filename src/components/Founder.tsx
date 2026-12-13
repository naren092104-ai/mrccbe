import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Clock,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Users,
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

interface FounderPhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
}

const FOUNDER_ACTIVITY_PHOTOS: FounderPhotoItem[] = [
  {
    id: 'kalam',
    src: MRC_ASSETS.founderAbdulKalam,
    title: 'Scientific Interaction with Dr. A.P.J. Abdul Kalam',
    caption:
      'Prof. S. Selvasekarapandian demonstrating experimental laboratory instrumentation to former President of India and scientist Dr. A.P.J. Abdul Kalam.',
  },
  {
    id: 'medal',
    src: MRC_ASSETS.founderGoldMedal,
    title: 'Dr. Radhakrishnan Gold Medal Award Laureate',
    caption:
      'Prof. Dr. S. Selvasekarapandian holding the Dr. Radhakrishnan Gold Medal Award, commemorative shield, and citation.',
  },
  {
    id: 'ceremony',
    src: MRC_ASSETS.founderAwardCeremony,
    title: 'National Seminar Award Presentation Ceremony',
    caption:
      'Award presentation at the 20th National Seminar on Contribution to Education and National Development, Chennai.',
  },
  {
    id: 'cert2014',
    src: MRC_ASSETS.founderAwardCert2014,
    title: 'GEPRA Dr. Radhakrishnan Gold Medal Certificate (2014)',
    caption:
      'Official award citation presented by Global Economic Progress & Research Association (GEPRA), New Delhi, on 6th September 2014.',
  },
];

type ModalMedia = {
  src: string;
  title: string;
  alt: string;
} | null;

export function Founder({ onNavigate }: FounderProps) {
  const [modalMedia, setModalMedia] = useState<ModalMedia>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    if (!modalMedia) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalMedia(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [modalMedia]);

  const numericMetrics = [
    { value: 409, label: 'Research Publications', icon: BookOpen },
    { value: 34, label: 'Ph.D. Candidates Guided', icon: GraduationCap },
    { value: 36, label: 'M.Phil. Candidates Guided', icon: Users },
    { value: 36, label: 'Years of Research Experience', icon: Award },
    { value: 37, label: 'Years of Teaching Experience', icon: Clock },
  ];

  const activePhoto = FOUNDER_ACTIVITY_PHOTOS[activePhotoIndex];

  return (
    <section
      id="founder"
      className="bg-[#031024] text-white border-b border-white/10 py-16 lg:py-24 scroll-mt-[72px] relative overflow-hidden"
    >
      {/* Atmospheric Deep Navy & Subtle Electric Blue Ambient Lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_38%,rgba(14,165,233,0.22),transparent_52%),radial-gradient(ellipse_at_85%_80%,rgba(10,102,194,0.22),transparent_52%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scientific-grid-dark opacity-70 pointer-events-none"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT COLUMN: Editorial Title + Large Framed Original Founder Portrait */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono tracking-[0.18em] uppercase text-[#38BDF8]">
                    Academic Leadership
                  </span>
                  <span className="w-10 h-px bg-[#38BDF8]/60" aria-hidden="true" />
                </div>
                <h2 className="font-serif font-bold text-white text-3xl sm:text-4xl leading-tight">
                  Founder &amp; Director
                </h2>
              </div>

              {/* Luminous Deep Navy Portrait Frame (Original Facial Features Untouched) */}
              <div className="relative p-1.5 bg-gradient-to-b from-[#38BDF8]/45 via-[#0A66C2]/30 to-[#38BDF8]/20 shadow-[0_24px_64px_rgba(2,12,28,0.85)]">
                <div className="relative bg-[#04142B] overflow-hidden border border-[#38BDF8]/30">
                  <div className="aspect-[3/4] overflow-hidden bg-[#04142B]">
                    <ScientificImage
                      src={MRC_ASSETS.founderPhoto}
                      alt="Prof. S. Selvasekarapandian, Founder & Director of Material Research Center (MRC), Coimbatore"
                      className="w-full h-full object-cover object-top scale-[1.02]"
                    />
                  </div>
                  {/* Subtle Dark Navy Bottom Fade for Engraved Nameplate Readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#031024] via-[#031024]/75 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-serif font-bold text-lg text-white leading-snug">
                      {FOUNDER_PROFILE.name}
                    </p>
                    <p className="text-xs font-mono tracking-wider text-[#38BDF8] mt-1">
                      Founder &amp; Director, MRC
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Name, Designations, Biography, 5 Stat Cards, Qualifications & Specializations */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <h3 className="font-serif font-bold text-3xl sm:text-[2.35rem] text-white leading-tight">
                  {FOUNDER_PROFILE.name}
                </h3>
                <p className="mt-1.5 text-lg font-medium text-[#38BDF8]">
                  Emeritus Professor (Honorary)
                </p>

                <div className="mt-3 pl-4 border-l-2 border-[#38BDF8]/70 space-y-0.5 text-sm sm:text-base text-[#CBD5E1]">
                  <p>Department of Physics, Bharathiar University, Coimbatore</p>
                  <p className="font-medium text-white">
                    Founder &amp; Director, Material Research Center (MRC)
                  </p>
                </div>

                <p className="mt-5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-[68ch]">
                  With 36 years of scientific research experience and 37 years of university teaching experience, Prof. S. Selvasekarapandian has guided 34 Ph.D. candidates and 36 M.Phil. candidates while authoring 409 research publications across solid-state ionics, radiation physics, crystal growth, and clean energy materials.
                </p>
              </div>

              {/* 5 Glass-Navy Verified Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {numericMetrics.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div
                      key={m.label}
                      className="mrc-glass-card mrc-glass-card-hover p-4 flex flex-col justify-between"
                    >
                      <Icon
                        className="w-4 h-4 text-[#38BDF8] mb-2.5 stroke-[1.6]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-2xl sm:text-3xl font-bold text-white leading-none">
                          <AnimatedCounter target={m.value} />
                        </p>
                        <p className="mt-2 text-[11px] text-[#CBD5E1] leading-snug">
                          {m.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Academic Qualifications & Research Specialization Split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Academic Qualifications */}
                <div className="mrc-glass-card p-6">
                  <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/12">
                    <GraduationCap
                      className="w-4 h-4 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <h4 className="font-serif font-bold text-base text-white">
                      Academic Qualifications
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {FOUNDER_PROFILE.qualifications.map((qual) => (
                      <div
                        key={qual.degree}
                        className="flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-sm text-white">
                            {qual.degree}
                          </p>
                          <p className="text-xs text-[#94A3B8] mt-0.5">
                            {qual.institution}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-[#38BDF8] tabular-nums whitespace-nowrap">
                          {qual.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Research Specialization */}
                <div className="mrc-glass-card p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/12">
                      <FlaskConical
                        className="w-4 h-4 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <h4 className="font-serif font-bold text-base text-white">
                        Research Specialization
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {FOUNDER_PROFILE.fieldsOfResearch.map((field) => (
                        <span
                          key={field}
                          className="px-3 py-1.5 text-xs font-medium bg-[#0A2550]/65 text-[#E2E8F0] border border-[#38BDF8]/30"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>

                  {onNavigate && (
                    <div className="mt-5 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => onNavigate('/publications')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View 409 Research Publications →</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Row: Academic Recognition Certificate + Founder Photos Gallery */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Academic Recognition (National Science Day 2026 Certificate) */}
                <div className="mrc-glass-card p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                      <h4 className="font-serif font-bold text-sm text-white">
                        Academic Recognition
                      </h4>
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
                      aria-label="Enlarge Academic Recognition Certificate"
                      className="text-[#93C5FD] hover:text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </button>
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
                    className="group block w-full text-left border border-white/15 bg-white p-1.5 hover:border-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-white">
                      <ScientificImage
                        src={MRC_ASSETS.founderCertificate}
                        alt="Bharathiar University National Science Day 2026 Certificate of Appreciation"
                        className="w-full h-full object-contain bg-white"
                      />
                    </div>
                  </button>

                  <p className="mt-3 text-xs text-[#CBD5E1] leading-relaxed">
                    <strong className="text-white">World’s Top 2% Scientists (Career Scientist)</strong> — {FOUNDER_PROFILE.recognition.issuer} ({FOUNDER_PROFILE.recognition.date})
                  </p>
                </div>

                {/* Academic Activities & Founder Photos Gallery (All 4 Founder Photos!) */}
                <div className="mrc-glass-card p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                      <h4 className="font-serif font-bold text-sm text-white">
                        Academic Activities &amp; Honors
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setModalMedia({
                          src: activePhoto.src,
                          title: activePhoto.title,
                          alt: activePhoto.caption,
                        })
                      }
                      aria-label={`Enlarge ${activePhoto.title}`}
                      className="text-[#93C5FD] hover:text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setModalMedia({
                        src: activePhoto.src,
                        title: activePhoto.title,
                        alt: activePhoto.caption,
                      })
                    }
                    className="group block w-full text-left border border-white/15 bg-[#020B1A] overflow-hidden hover:border-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <ScientificImage
                        src={activePhoto.src}
                        alt={activePhoto.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="mt-3 space-y-2.5">
                    <p className="text-xs text-[#CBD5E1] leading-relaxed line-clamp-2">
                      <strong className="text-white">{activePhoto.title}:</strong> {activePhoto.caption}
                    </p>

                    {/* Thumbnail Selector for all 4 Founder Photos */}
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {FOUNDER_ACTIVITY_PHOTOS.map((photo, idx) => {
                        const selected = idx === activePhotoIndex;
                        return (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => setActivePhotoIndex(idx)}
                            aria-label={`Show ${photo.title}`}
                            aria-pressed={selected}
                            className={`aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                              selected
                                ? 'border-[#38BDF8] ring-1 ring-[#38BDF8]'
                                : 'border-white/15 opacity-65 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.title}
                              loading="lazy"
                              className="w-full h-full object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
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
          className="fixed inset-0 z-50 bg-[#020B1A]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalMedia(null)}
        >
          <div
            className="bg-[#061836] border border-[#38BDF8]/35 max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-white/12 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-white truncate">
                {modalMedia.title}
              </p>
              <button
                type="button"
                onClick={() => setModalMedia(null)}
                aria-label="Close preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#020B1A] overflow-auto flex items-center justify-center">
              <img
                src={modalMedia.src}
                alt={modalMedia.alt}
                className="max-h-[74vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3 bg-[#041326] border-t border-white/12 text-xs text-[#CBD5E1]">
              {modalMedia.alt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
