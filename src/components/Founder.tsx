import { useEffect, useState } from 'react';
import { Award, BookOpen, ExternalLink, GraduationCap, X } from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import { MRC_ASSETS } from '../lib/constants';
import { Reveal } from './Reveal';
import { ScientificImage } from './ScientificImage';
import type { RoutePath } from '../hooks/useRouter';

interface FounderProps {
  onNavigate?: (path: RoutePath, sectionId?: string) => void;
}

export function Founder({ onNavigate }: FounderProps) {
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    if (!certOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCertOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [certOpen]);

  const prominentStat = FOUNDER_PROFILE.achievements[0];
  const secondaryStats = FOUNDER_PROFILE.achievements.slice(1);

  return (
    <section
      id="founder"
      className="bg-[#F7FAFC] border-b border-[#D8E2EC] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0878C9] mb-2">
              Academic Leadership
            </p>
            <h2 className="font-serif font-bold text-[#073B70] text-2xl sm:text-3xl lg:text-[2.15rem] leading-tight">
              Founder &amp; Director
            </h2>
          </div>

          <div className="bg-white border border-[#D8E2EC]">
            {/* Top Academic Profile Header & Portrait */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#D8E2EC]">
              {/* Founder Portrait Column */}
              <div className="lg:col-span-4 p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-[#D8E2EC] bg-[#F7FAFC]/60 flex flex-col items-center lg:items-start">
                <div className="w-full max-w-[300px] aspect-[3/4] border border-[#D8E2EC] bg-white overflow-hidden">
                  <ScientificImage
                    src={MRC_ASSETS.founderPhoto}
                    alt="Prof. S. Selvasekarapandian, Founder & Director of Material Research Center (MRC), Coimbatore"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-xs font-serif italic text-[#475569] text-center lg:text-left">
                  Prof. S. Selvasekarapandian — Founder &amp; Director, Material Research Center (MRC).
                </p>
              </div>

              {/* Professor Biography, Designations & Qualifications */}
              <div className="lg:col-span-8 p-7 sm:p-9 lg:p-11 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#073B70] leading-tight">
                    {FOUNDER_PROFILE.name}
                  </h3>

                  <div className="mt-3 space-y-1 text-sm sm:text-base text-[#142233]">
                    <p className="font-semibold text-[#064A89]">
                      Emeritus Professor (Honorary)
                    </p>
                    <p className="text-[#475569]">
                      Department of Physics, Bharathiar University, Coimbatore
                    </p>
                    <p className="font-medium text-[#142233] pt-1">
                      Founder &amp; Director, Material Research Center (MRC)
                    </p>
                  </div>

                  <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-[64ch]">
                    With 36 years of scientific research experience and 37 years of university teaching experience, Prof. S. Selvasekarapandian has guided 34 Ph.D. candidates and 36 M.Phil candidates while authoring 409 research publications across solid-state ionics, radiation physics, crystal growth, and clean energy materials.
                  </p>

                  {/* Educational Qualifications */}
                  <div className="mt-8 pt-6 border-t border-[#D8E2EC]">
                    <div className="flex items-center gap-2 mb-4">
                      <GraduationCap
                        className="w-4 h-4 text-[#0878C9]"
                        aria-hidden="true"
                      />
                      <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#073B70]">
                        Academic Qualifications
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {FOUNDER_PROFILE.qualifications.map((qual) => (
                        <div
                          key={qual.degree}
                          className="p-4 bg-[#F7FAFC] border border-[#D8E2EC]"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-serif font-bold text-base text-[#073B70]">
                              {qual.degree}
                            </p>
                            <span className="font-mono text-xs text-[#0878C9] tabular-nums whitespace-nowrap">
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
                </div>
              </div>
            </div>

            {/* Academic Contributions — Prominent 409 Publications + 4 Metric Cards */}
            <div className="p-7 sm:p-9 lg:p-11 border-b border-[#D8E2EC] bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#073B70]">
                  Academic Contributions &amp; Research Record
                </h4>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/publications')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0878C9] hover:text-[#073B70] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>View Publications Archive</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Prominent 409 Publications Card */}
                <div className="lg:col-span-4 bg-[#073B70] text-white p-6 sm:p-7 flex flex-col justify-between">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#EAF6FF]/80">
                    Distinguished Output
                  </p>
                  <div className="my-3">
                    <p className="font-mono tabular-nums text-5xl sm:text-6xl font-bold tracking-tight">
                      {prominentStat.value}
                    </p>
                    <p className="mt-2 font-serif text-lg font-bold text-white">
                      {prominentStat.label}
                    </p>
                  </div>
                  <p className="text-xs text-[#EAF6FF]/80 leading-relaxed">
                    Peer-reviewed contributions in solid-state ionics, functional materials, and applied physics.
                  </p>
                </div>

                {/* 4 Structured Academic Stat Cards */}
                <div className="lg:col-span-8 grid grid-cols-2 gap-4">
                  {secondaryStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-5 sm:p-6 bg-[#F7FAFC] border border-[#D8E2EC] flex flex-col justify-between"
                    >
                      <p className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-[#073B70]">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-sm font-medium text-[#142233]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Split: Fields of Research + National Science Day 2026 Certificate */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-7 sm:p-9 lg:p-11 border-b lg:border-b-0 lg:border-r border-[#D8E2EC]">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#073B70] mb-5">
                  Fields of Research Specialization
                </h4>

                <ol className="divide-y divide-[#EAF0F6]">
                  {FOUNDER_PROFILE.fieldsOfResearch.map((field, index) => (
                    <li
                      key={field}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
                    >
                      <span className="font-mono text-xs font-medium text-[#0878C9] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#142233]">
                        {field}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Authentic Bharathiar University Recognition Certificate */}
              <div className="lg:col-span-6 p-7 sm:p-9 lg:p-11 bg-[#EAF6FF]/35 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-[#239447]" aria-hidden="true" />
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#073B70]">
                      Academic Recognition
                    </h4>
                  </div>

                  <p className="font-serif font-bold text-lg text-[#073B70]">
                    {FOUNDER_PROFILE.recognition.citation}
                  </p>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    {FOUNDER_PROFILE.recognition.title} · {FOUNDER_PROFILE.recognition.issuer} ({FOUNDER_PROFILE.recognition.date})
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setCertOpen(true)}
                    className="group block w-full text-left border border-[#D8E2EC] bg-white p-2 hover:border-[#0878C9] transition-colors cursor-pointer"
                    aria-label="Inspect Bharathiar University National Science Day 2026 Certificate of Appreciation"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#F7FAFC]">
                      <ScientificImage
                        src={MRC_ASSETS.founderCertificate}
                        alt="Bharathiar University National Science Day 2026 Certificate of Appreciation presented to Dr. S. Selvasekarapandian for being listed among The World's Top 2% Scientists (Career Scientist)"
                        className="w-full h-full object-contain bg-white"
                      />
                    </div>
                    <div className="mt-2 px-1 flex items-center justify-between text-xs font-medium text-[#073B70] group-hover:text-[#0878C9]">
                      <span>View Official Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Accessible Certificate Lightbox Modal */}
      {certOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bharathiar University Certificate of Appreciation"
          className="fixed inset-0 z-50 bg-[#073B70]/80 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setCertOpen(false)}
        >
          <div
            className="bg-white border border-[#D8E2EC] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#D8E2EC] flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#073B70] truncate">
                {FOUNDER_PROFILE.recognition.title} — {FOUNDER_PROFILE.name}
              </p>
              <button
                type="button"
                onClick={() => setCertOpen(false)}
                aria-label="Close certificate preview"
                className="w-9 h-9 inline-flex items-center justify-center text-[#475569] hover:text-[#073B70] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#F7FAFC] overflow-auto flex items-center justify-center">
              <img
                src={MRC_ASSETS.founderCertificate}
                alt="Bharathiar University National Science Day 2026 Certificate of Appreciation presented to Dr. S. Selvasekarapandian"
                className="max-h-[76vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
