import { Facilities } from '../components/Facilities';
import { Services } from '../components/Services';
import type { RoutePath } from '../hooks/useRouter';

interface FacilitiesPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <>
      <section className="bg-[#FFFFFF] border-b border-[#E8E5DD] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
            Characterization &amp; Analytical Services
          </p>
          <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#252525] leading-tight">
            Research Facilities &amp; Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77746D] max-w-2xl leading-relaxed">
            Dedicated instrumentation for thermal conditioning, homogeneous synthesis, electrochemical impedance spectroscopy, and academic research collaboration.
          </p>
        </div>
      </section>

      <Facilities onNavigate={onNavigate} />
      <Services onNavigate={onNavigate} />
    </>
  );
}
