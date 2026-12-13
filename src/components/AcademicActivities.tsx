import { useEffect, useState } from 'react';
import { ArrowRight, Expand, X } from 'lucide-react';
import { MRC_ASSETS } from '../lib/constants';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface AcademicActivitiesProps {
  compact?: boolean;
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

export interface ActivityRecord {
  id: string;
  category: string;
  title: string;
  meta?: string;
  description: string;
  src: string;
  position: string;
  alt: string;
}

export const VERIFIED_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'xrd-workshop',
    category: 'Workshop & Academic Training',
    title: 'Workshop on XRD and Its Applications',
    meta: 'Organized by Materials Research Center · Run by Subramanian Thangathai Educational Trust, Coimbatore',
    description:
      'Documented academic workshop and training programme conducted by Materials Research Center in Coimbatore focusing on X-ray diffraction and its materials science applications.',
    src: MRC_ASSETS.labWorkshopBanner,
    position: 'object-center',
    alt: 'Workshop on XRD and Its Applications banner organized by Materials Research Center, Coimbatore',
  },
  {
    id: 'kalam-interaction',
    category: 'Scientific Heritage',
    title: 'Scientific Interaction with Dr. A.P.J. Abdul Kalam',
    description:
      'Authentic laboratory photograph capturing Prof. S. Selvasekarapandian demonstrating scientific apparatus to Dr. A.P.J. Abdul Kalam.',
    src: MRC_ASSETS.founderAbdulKalam,
    position: 'object-top',
    alt: 'Prof. S. Selvasekarapandian demonstrating experimental apparatus to Dr. A.P.J. Abdul Kalam',
  },
  {
    id: 'radhakrishnan-ceremony',
    category: 'National Seminar & Award',
    title: '20th National Seminar — Award Presentation',
    meta: '6th September 2014 · Chennai',
    description:
      'Presentation of the Dr. Radhakrishnan Gold Medal Award during the 20th National Seminar on "Contribution to Education and National Development".',
    src: MRC_ASSETS.founderAwardCeremony,
    position: 'object-top',
    alt: 'Prof. S. Selvasekarapandian receiving the Dr. Radhakrishnan Gold Medal Award at the 20th National Seminar in Chennai',
  },
  {
    id: 'radhakrishnan-laureate',
    category: 'Academic Honor',
    title: 'Dr. Radhakrishnan Gold Medal & Commemorative Shield',
    meta: 'Global Economic Progress & Research Association (GEPRA), New Delhi',
    description:
      'Prof. Dr. S. Selvasekarapandian with the Dr. Radhakrishnan Gold Medal Award, citation, and commemorative shield.',
    src: MRC_ASSETS.founderGoldMedal,
    position: 'object-top',
    alt: 'Prof. Dr. S. Selvasekarapandian holding the Dr. Radhakrishnan Gold Medal Award and citation',
  },
  {
    id: 'radhakrishnan-citation',
    category: 'Award Citation',
    title: 'Dr. Radhakrishnan Gold Medal Award Certificate',
    meta: '6th September 2014 · Chennai',
    description:
      'Official citation presented to Prof. Dr. S. Selvasekarapandian by Global Economic Progress & Research Association (GEPRA), New Delhi.',
    src: MRC_ASSETS.founderAwardCert2014,
    position: 'object-center',
    alt: 'Dr. Radhakrishnan Gold Medal Award Certificate presented to Prof. Dr. S. Selvasekarapandian',
  },
  {
    id: 'bharathiar-science-day',
    category: 'Academic Recognition',
    title: 'National Science Day 2026 — Certificate of Appreciation',
    meta: '28th February 2026 · Bharathiar University, Coimbatore',
    description:
      "Conferred in recognition of being listed among The World's Top 2% Scientists (Career Scientist).",
    src: MRC_ASSETS.founderCertificate,
    position: 'object-center',
    alt: "Bharathiar University National Science Day 2026 Certificate of Appreciation for listing among The World's Top 2% Scientists",
  },
  {
    id: 'international-conferences',
    category: 'Conferences & Seminars',
    title: 'International Conferences & Honors Archive',
    description:
      'Documented conference group records, academic honors, and institutional recognition displayed at Materials Research Center, Coimbatore.',
    src: MRC_ASSETS.labAwardsShowcase,
    position: 'object-[center_42%]',
    alt: 'Display cabinet of international functional materials conferences and academic awards at MRC Coimbatore',
  },
];

export function AcademicActivities({
  compact = false,
  onNavigate,
}: AcademicActivitiesProps) {
  const [selected, setSelected] = useState<ActivityRecord | null>(null);

  useEffect(() => {
    if (!selected) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selected]);

  const [featured, ...galleryItems] = VERIFIED_ACTIVITIES;

  return (
    <section
      id="activities"
      className="bg-[#FFFFFF] border-b border-[#E8E5DD] py-14 lg:py-20 scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {compact ? (
          <>
            {/* Compact Homepage 3-Column Editorial Spotlight */}
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Col 1: Editorial Intro & Archive Link */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-px bg-[#A88954]" aria-hidden="true" />
                    <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#A88954]">
                      Academic Engagement
                    </p>
                  </div>
                  <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-[2.25rem] leading-[1.12]">
                    Research &amp; Academic Engagement
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#77746D] leading-relaxed">
                    Workshops, scientific interactions, national seminars, and collaborative research programmes that foster knowledge exchange and advanced materials research.
                  </p>
                  {onNavigate && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('/activities')}
                        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#1E3A2F] hover:text-[#A88954] transition-colors cursor-pointer"
                      >
                        <span>Full Activities Archive</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Col 2: Featured XRD Workshop Photo */}
                <div className="lg:col-span-4">
                  <ImageReveal>
                    <button
                      type="button"
                      onClick={() => setSelected(featured)}
                      aria-label={`Inspect ${featured.title}`}
                      className="group relative block w-full aspect-[16/11] rounded-[8px] overflow-hidden border border-[#E8E5DD] hover:border-[#A88954] bg-[#1E3A2F] shadow-[0_6px_20px_rgba(30,58,47,0.08)] cursor-pointer text-left"
                    >
                      <ScientificImage
                        src={featured.src}
                        alt={featured.alt}
                        className={`w-full h-full object-cover ${featured.position} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase bg-[#FFFFFF]/95 text-[#252525] border border-[#E8E5DD] rounded-[3px]">
                        <Expand className="w-2.5 h-2.5 text-[#A88954]" aria-hidden="true" />
                        <span>Inspect Photo</span>
                      </span>
                    </button>
                  </ImageReveal>
                </div>

                {/* Col 3: Stacked Event Highlights */}
                <div className="lg:col-span-4 divide-y divide-[#E8E5DD] lg:pl-2">
                  <div className="pb-5">
                    <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#252525] leading-snug mb-2">
                      {featured.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77746D] leading-relaxed">
                      {featured.description}
                    </p>
                    {featured.meta && (
                      <p className="mt-2 text-[11px] font-mono text-[#A88954]">
                        {featured.meta}
                      </p>
                    )}
                  </div>

                  <div className="pt-5">
                    <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#252525] leading-snug mb-2">
                      Academic Research Collaboration &amp; Seminars
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77746D] leading-relaxed">
                      Collaborative seminars, international conferences, and documented scholarly exchanges including laboratory instrumentation demonstrations and national honours.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

          </>
        ) : (
          <>
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-[#E8E5DD]">
                <div className="lg:col-span-7">
                  <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
                    Workshops · Seminars · Conferences · Honors
                  </p>
                  <h2 className="font-serif font-semibold text-[#252525] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]">
                    Academic Activities &amp; Events
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[#77746D] leading-relaxed lg:text-right">
                    Authentic photographic documentation of academic workshops, national seminars, international conferences, and scholarly honors.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Featured Editorial Highlight: Workshop on XRD and Its Applications */}
            <Reveal>
              <article className="group rounded-[6px] bg-[#F8F7F2] border border-[#E8E5DD] grid grid-cols-1 lg:grid-cols-12 items-stretch mb-10 overflow-hidden">
                <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E8E5DD]">
                  <ImageReveal>
                    <button
                      type="button"
                      onClick={() => setSelected(featured)}
                      aria-label={`Inspect ${featured.title}`}
                      className="relative block w-full aspect-[16/9] overflow-hidden bg-[#1E3A2F] cursor-pointer text-left"
                    >
                      <ScientificImage
                        src={featured.src}
                        alt={featured.alt}
                        className={`w-full h-full object-cover ${featured.position} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase bg-[#FFFFFF]/95 text-[#252525] border border-[#E8E5DD]">
                        <Expand className="w-3 h-3 text-[#A88954]" aria-hidden="true" />
                        <span>Inspect Photo</span>
                      </span>
                    </button>
                  </ImageReveal>
                </div>

                <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#A88954] mb-3">
                      {featured.category}
                    </p>
                    <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#252525] leading-snug mb-4 group-hover:text-[#1E3A2F] transition-colors">
                      {featured.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#77746D] leading-relaxed mb-5">
                      {featured.description}
                    </p>
                  </div>
                  {featured.meta && (
                    <p className="pt-5 border-t border-[#E8E5DD] text-xs font-mono text-[#252525]">
                      {featured.meta}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>

            {/* Full Editorial Photo Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {galleryItems.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <article className="group h-full flex flex-col rounded-[6px] overflow-hidden bg-[#F8F7F2] border border-[#E8E5DD] hover:border-[#A88954] transition-colors duration-300">
                    <ImageReveal delay={idx * 0.06}>
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        aria-label={`Inspect ${item.title}`}
                        className="relative block w-full aspect-[4/3] border-b border-[#E8E5DD] overflow-hidden bg-[#1E3A2F] cursor-pointer text-left"
                      >
                        <ScientificImage
                          src={item.src}
                          alt={item.alt}
                          className={`w-full h-full object-cover ${item.position} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono tracking-[0.14em] uppercase bg-[#FFFFFF]/95 text-[#252525] border border-[#E8E5DD]">
                          {item.category}
                        </span>
                      </button>
                    </ImageReveal>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#252525] leading-snug mb-2 group-hover:text-[#1E3A2F] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#77746D] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      {item.meta && (
                        <p className="mt-4 pt-3 border-t border-[#E8E5DD] text-[11px] font-mono text-[#77746D]">
                          {item.meta}
                        </p>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Accessible Activity Detail Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 bg-[#252525]/88 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E8E5DD] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden rounded-[6px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#E8E5DD] flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#A88954]">
                  {selected.category}
                </p>
                <p className="font-serif font-semibold text-sm sm:text-base text-[#252525]">
                  {selected.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close activity photo preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#77746D] hover:text-[#252525] hover:bg-[#F8F7F2] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#F8F7F2] overflow-auto flex items-center justify-center">
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E8E5DD] space-y-1">
              <p className="text-xs sm:text-sm text-[#252525]">{selected.description}</p>
              {selected.meta && (
                <p className="text-[11px] font-mono text-[#77746D]">{selected.meta}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
