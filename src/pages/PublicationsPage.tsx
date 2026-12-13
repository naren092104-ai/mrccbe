import { Publications } from '../components/Publications';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import type { RoutePath } from '../hooks/useRouter';

interface PublicationsPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function PublicationsPage({ onNavigate }: PublicationsPageProps) {
  return (
    <>
      <section className="bg-[#041326] text-white border-b border-white/10 py-14 lg:py-18">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#22D3EE] mb-2">
            Peer-Reviewed Research Archive
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            Research Publications
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            Documenting 409 peer-reviewed scientific publications spanning solid-state ionics, biosensors, functional polymers, radiation physics, crystal growth, and clean energy storage.
          </p>
        </div>
      </section>

      <Publications onRequestReprints={() => onNavigate('/contact')} />

      <section className="bg-[#031024] py-14 border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-white">
              Research Domains Covered Across Publications
            </h2>
            <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
              {FOUNDER_PROFILE.fieldsOfResearch.join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#031024] bg-white hover:bg-[#EAF6FF] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
          >
            Request Reprints or Collaboration
          </button>
        </div>
      </section>
    </>
  );
}
