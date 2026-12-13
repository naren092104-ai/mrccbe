import { Publications } from '../components/Publications';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import type { RoutePath } from '../hooks/useRouter';

interface PublicationsPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function PublicationsPage({ onNavigate }: PublicationsPageProps) {
  return (
    <>
      <section className="bg-[#073B70] text-white border-b border-[#064A89] py-12 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8FD0FF] mb-2">
            Peer-Reviewed Research Archive
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            Research Publications
          </h1>
          <p className="mt-3 text-base text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Documenting 409 peer-reviewed scientific publications spanning solid-state ionics, biosensors, functional polymers, radiation physics, crystal growth, and clean energy storage.
          </p>
        </div>
      </section>

      <Publications />

      {/* Research Specializations Cross-Reference Band */}
      <section className="bg-[#F7FAFC] py-14">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#073B70]">
              Research Domains Covered Across Publications
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              {FOUNDER_PROFILE.fieldsOfResearch.join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#073B70] hover:bg-[#064A89] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
          >
            Request Reprints or Collaboration
          </button>
        </div>
      </section>
    </>
  );
}
