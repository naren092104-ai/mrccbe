import { About } from '../components/About';
import { InstitutionalStats } from '../components/InstitutionalStats';
import { MissionVision } from '../components/MissionVision';
import { Founder } from '../components/Founder';
import { Services } from '../components/Services';
import { Sustainability } from '../components/Sustainability';
import type { RoutePath } from '../hooks/useRouter';

interface AboutPageProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <section className="bg-[#061D35] text-white border-b border-[#092D50] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-3">
            Institution &amp; Leadership
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            About Material Research Center (MRC)
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Dedicated to advancing solid-state ionics, precision electrochemical characterization, and clean energy storage technologies in Coimbatore, Tamil Nadu.
          </p>
        </div>
      </section>

      <About onNavigate={onNavigate} showLearnMore={false} />
      <InstitutionalStats />
      <MissionVision />
      <Founder onNavigate={onNavigate} />
      <Services onNavigate={onNavigate} />
      <Sustainability />
    </>
  );
}
