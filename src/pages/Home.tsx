import { Founder } from '../components/Founder';
import { InstitutionalStats } from '../components/InstitutionalStats';
import { AcademicActivities } from '../components/AcademicActivities';
import { ResearchAreas } from '../components/ResearchAreas';
import { About } from '../components/About';
import { MissionVision } from '../components/MissionVision';
import { Facilities } from '../components/Facilities';
import { Services } from '../components/Services';
import { Publications } from '../components/Publications';
import { Sustainability } from '../components/Sustainability';
import { Contact } from '../components/Contact';
import type { RoutePath } from '../hooks/useRouter';

interface HomeProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <>
      {/* 1. FOUNDER – FIRST AND MOST PROMINENT */}
      <Founder asHero onNavigate={onNavigate} />

      {/* 2. FOUNDER'S ACADEMIC PROFILE AND ACHIEVEMENTS */}
      <InstitutionalStats />

      {/* 3. ACADEMIC ACTIVITIES AND EVENTS */}
      <AcademicActivities compact onNavigate={onNavigate} />

      {/* 4. RESEARCH CONTRIBUTIONS & EXPERTISE */}
      <ResearchAreas onNavigate={onNavigate} />

      {/* 5. ABOUT MRC + MISSION & VISION */}
      <About onNavigate={onNavigate} showLearnMore />
      <MissionVision />

      {/* 6. RESEARCH FACILITIES AND SERVICES */}
      <Facilities compact onNavigate={onNavigate} />
      <Services onNavigate={onNavigate} />

      {/* 7. PUBLICATIONS */}
      <Publications
        compact
        onViewAll={() => onNavigate('/publications')}
        onRequestReprints={() => onNavigate('/contact')}
      />

      {/* CLEAN ENERGY SUSTAINABILITY CONTEXT */}
      <Sustainability />

      {/* 8. CONTACT */}
      <Contact />
    </>
  );
}
