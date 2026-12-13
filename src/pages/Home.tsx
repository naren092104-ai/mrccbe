import { Founder } from '../components/Founder';
import { InstitutionalStats } from '../components/InstitutionalStats';
import { AcademicActivities } from '../components/AcademicActivities';
import { ResearchAreas } from '../components/ResearchAreas';
import { About } from '../components/About';
import { MissionVision } from '../components/MissionVision';
import { Facilities } from '../components/Facilities';
import { Services } from '../components/Services';
import { Publications } from '../components/Publications';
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

      {/* 3. RESEARCH CONTRIBUTIONS & EXPERTISE */}
      <ResearchAreas compact onNavigate={onNavigate} />

      {/* 4. RESEARCH FACILITIES */}
      <Facilities compact onNavigate={onNavigate} />

      {/* 5. ACADEMIC ACTIVITIES AND ENGAGEMENT */}
      <AcademicActivities compact onNavigate={onNavigate} />

      {/* 6. COLLABORATE BANNER & RESEARCH SERVICES */}
      <Services compact onNavigate={onNavigate} />

      {/* 7. ABOUT MRC + MISSION & VISION */}
      <About onNavigate={onNavigate} showLearnMore />
      <MissionVision />

      {/* 7. PUBLICATIONS */}
      <Publications
        compact
        onViewAll={() => onNavigate('/publications')}
        onRequestReprints={() => onNavigate('/contact')}
      />

      {/* 8. CONTACT */}
      <Contact />
    </>
  );
}
