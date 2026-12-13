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
      <section className="bg-[#041326] text-white border-b border-white/10 py-14 lg:py-18">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#22D3EE] mb-2">
            Institution &amp; Leadership
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            About Material Research Center (MRC)
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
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
