import { About } from '../components/About';
import { MissionVision } from '../components/MissionVision';
import { Founder } from '../components/Founder';
import { InstitutionalStats } from '../components/InstitutionalStats';
import { Services } from '../components/Services';
import { Sustainability } from '../components/Sustainability';
import type { RoutePath } from '../hooks/useRouter';

interface AboutPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <section className="bg-[#FFFFFF] border-b border-[#E8E5DD] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
            Institution &amp; Leadership
          </p>
          <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#252525] leading-tight">
            About Material Research Center (MRC)
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77746D] max-w-2xl leading-relaxed">
            Run by Subramanian Thangathai Educational Trust in Coimbatore, Tamil Nadu—dedicated to solid-state ionics, precision electrochemical characterization, and clean energy research.
          </p>
        </div>
      </section>

      <About onNavigate={onNavigate} showLearnMore={false} />
      <MissionVision />
      <Founder onNavigate={onNavigate} />
      <InstitutionalStats />
      <Services onNavigate={onNavigate} />
      <Sustainability />
    </>
  );
}
