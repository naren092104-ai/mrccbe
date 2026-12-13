import { About } from '../components/About';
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
      {/* Institutional Subpage Banner */}
      <section className="bg-[#073B70] text-white border-b border-[#064A89] py-12 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8FD0FF] mb-2">
            Institution &amp; Leadership
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            About Material Research Center (MRC)
          </h1>
          <p className="mt-3 text-base text-[#EAF6FF]/85 max-w-2xl leading-relaxed">
            Dedicated to advancing solid-state ionics, precision electrochemical characterization, and clean energy storage technologies in Coimbatore, Tamil Nadu.
          </p>
        </div>
      </section>

      <About onNavigate={onNavigate} showLearnMore={false} />
      <MissionVision />
      <Founder onNavigate={onNavigate} />
      <Services onNavigate={onNavigate} />
      <Sustainability />
    </>
  );
}
