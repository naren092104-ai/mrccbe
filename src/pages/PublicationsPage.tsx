import { Publications } from '../components/Publications';
import { FOUNDER_PROFILE } from '../data/researchAreas';
import type { RoutePath } from '../hooks/useRouter';

interface PublicationsPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function PublicationsPage({ onNavigate }: PublicationsPageProps) {
  return (
    <>
      <section className="bg-[#061D35] text-white border-b border-[#092D50] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-3">
            Peer-Reviewed Research Profile
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Research Publications
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            409 peer-reviewed scientific publications spanning solid-state ionics, biosensors, functional polymers, radiation physics, crystal growth, and clean energy storage.
          </p>
        </div>
      </section>

      <Publications onRequestReprints={() => onNavigate('/contact')} />

      <section className="bg-[#F4F7FA] py-14 border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#061D35]">
              Academic Inquiries &amp; Scholarly Collaborations
            </h2>
            <p className="mt-2 text-sm text-[#4A5B6E] leading-relaxed">
              {FOUNDER_PROFILE.fieldsOfResearch.join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-white bg-[#092D50] hover:bg-[#1477B8] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
          >
            Request Reprints or Collaboration
          </button>
        </div>
      </section>
    </>
  );
}
