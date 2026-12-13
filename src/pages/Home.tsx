import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { MissionVision } from '../components/MissionVision';
import { ResearchAreas } from '../components/ResearchAreas';
import { Facilities } from '../components/Facilities';
import { Founder } from '../components/Founder';
import { Publications } from '../components/Publications';
import { Services } from '../components/Services';
import { Sustainability } from '../components/Sustainability';
import { Contact } from '../components/Contact';
import type { RoutePath } from '../hooks/useRouter';

interface HomeProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <About onNavigate={onNavigate} showLearnMore />
      <MissionVision />
      <ResearchAreas onNavigate={onNavigate} />
      <Facilities />
      <Founder onNavigate={onNavigate} />
      <Publications compact onViewAll={() => onNavigate('/publications')} />
      <Services onNavigate={onNavigate} />
      <Sustainability />
      <Contact />
    </>
  );
}
