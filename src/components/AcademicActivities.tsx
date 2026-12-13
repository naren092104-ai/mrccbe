import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { MRC_ASSETS } from '../lib/constants';
import { ImageReveal } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';

interface ActivityItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  src: string;
  position: string;
  alt: string;
}

const ACADEMIC_ACTIVITIES: ActivityItem[] = [
  {
    id: 'xrd-workshop',
    tag: 'Workshop & Training',
    title: 'Workshop on XRD and Its Applications',
    description:
      'Academic workshop organized by Materials Research Center under the Subramanian Thangathai Educational Trust in Coimbatore, advancing X-ray diffraction characterization skills for scholars.',
    src: MRC_ASSETS.labWorkshopBanner,
    position: 'object-center',
    alt: 'Workshop on XRD and Its Applications banner organized by Materials Research Center, Coimbatore',
  },
  {
    id: 'kalam-visit',
    tag: 'Scientific Heritage',
    title: 'Scientific Interaction with Dr. A.P.J. Abdul Kalam',
    description:
      'Archival laboratory photograph capturing Prof. S. Selvasekarapandian demonstrating experimental scientific apparatus to former President of India Dr. A.P.J. Abdul Kalam.',
    src: MRC_ASSETS.founderAbdulKalam,
    position: 'object-top',
    alt: 'Prof. S. Selvasekarapandian demonstrating laboratory instrumentation to Dr. A.P.J. Abdul Kalam',
  },
  {
    id: 'gold-medal-ceremony',
    tag: 'National Seminar & Award',
    title: 'Dr. Radhakrishnan Gold Medal Award Ceremony (2014)',
    description:
      'Award presentation at the 20th National Seminar on "Contribution to Education and National Development" held on 6th September 2014 in Chennai.',
    src: MRC_ASSETS.founderAwardCeremony,
    position: 'object-top',
    alt: 'Prof. S. Selvasekarapandian receiving the Dr. Radhakrishnan Gold Medal Award on stage',
  },
  {
    id: 'gold-medal-portrait',
    tag: 'Academic Honor',
    title: 'Dr. Radhakrishnan Gold Medal & Citation',
    description:
      'Prof. Dr. S. Selvasekarapandian with the Global Economic Progress & Research Association (GEPRA) Gold Medal, commemorative shield, and award citation.',
    src: MRC_ASSETS.founderGoldMedal,
    position: 'object-top',
    alt: 'Prof. Dr. S. Selvasekarapandian holding the Dr. Radhakrishnan Gold Medal Award and citation',
  },
  {
    id: 'bharathiar-recognition',
    tag: 'Global Recognition · 2026',
    title: 'National Science Day 2026 Certificate of Appreciation',
    description:
      "Conferred by Bharathiar University, Coimbatore on 28th February 2026 in recognition of listing among The World's Top 2% Scientists (Career Scientist).",
    src: MRC_ASSETS.founderCertificate,
    position: 'object-center',
    alt: 'Bharathiar University National Science Day 2026 Certificate of Appreciation',
  },
  {
    id: 'conferences-cabinet',
    tag: 'International Conferences',
    title: 'International Conferences & Institutional Honors',
    description:
      'Photographic archive of international functional materials conferences, faculty recognitions, and lifetime awards displayed at MRC Coimbatore.',
    src: MRC_ASSETS.labAwardsShowcase,
    position: 'object-[center_42%]',
    alt: 'MRC display cabinet showcasing international conference photographs and academic awards',
  },
];

export function AcademicActivities() {
  const [selected, setSelected] = useState<ActivityItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selected]);

  return (
    <section
      id="activities"
      className="bg-white border-b border-[#DDE5EE] py-16 lg:py-24 scroll-mt-[74px]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-12 border-b border-[#DDE5EE]">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#1477B8] mb-3">
                Conferences, Workshops &amp; Honors
              </p>
              <h2 className="font-serif font-bold text-[#061D35] text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-tight">
                Academic Activities and Workshops
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#4A5B6E] leading-relaxed">
              Documented scientific workshops, national and international conference engagements, and academic recognitions honoring MRC’s scholarly leadership.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACADEMIC_ACTIVITIES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <article className="group h-full flex flex-col bg-[#F4F7FA] border border-[#DDE5EE] hover:border-[#1477B8] transition-colors">
                <ImageReveal>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative block w-full aspect-[16/10] border-b border-[#DDE5EE] overflow-hidden bg-[#061D35] cursor-pointer text-left"
                  >
                    <ScientificImage
                      src={item.src}
                      alt={item.alt}
                      className={`w-full h-full object-cover ${item.position} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D35]/45 via-transparent to-transparent"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono tracking-[0.14em] uppercase bg-[#061D35]/90 text-white">
                      {item.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase bg-white/95 text-[#061D35]">
                      <Expand className="w-3 h-3" aria-hidden="true" />
                      <span>View</span>
                    </span>
                  </button>
                </ImageReveal>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#061D35] leading-snug mb-2.5 group-hover:text-[#1477B8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A5B6E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 bg-[#061D35]/92 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white border border-[#DDE5EE] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#DDE5EE] flex items-center justify-between gap-4">
              <p className="font-serif font-bold text-sm sm:text-base text-[#061D35] truncate">
                {selected.title}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close activity preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#4A5B6E] hover:text-[#061D35] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#061D35] overflow-auto flex items-center justify-center">
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#F4F7FA] border-t border-[#DDE5EE] text-xs sm:text-sm text-[#4A5B6E]">
              {selected.description}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
