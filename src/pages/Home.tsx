import { Founder } from '../components/Founder';
import { About } from '../components/About';
import { MissionVision } from '../components/MissionVision';
import { ResearchAreas } from '../components/ResearchAreas';
import { Facilities } from '../components/Facilities';
import { Services } from '../components/Services';
import { Publications } from '../components/Publications';
import { AcademicActivities } from '../components/AcademicActivities';
import { Sustainability } from '../components/Sustainability';
import { Contact } from '../components/Contact';
import type { RoutePath } from '../hooks/useRouter';

interface HomeProps {
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <>
      {/* SECTION 1 – FOUNDER INTRODUCTION (FIRST SECTION) */}
      <Founder asHero onNavigate={onNavigate} />

      {/* SECTION 2 – ABOUT MATERIALS RESEARCH CENTER */}
      <About onNavigate={onNavigate} showLearnMore />
      <MissionVision />

      {/* SECTION 3 – RESEARCH EXPERTISE */}
      <ResearchAreas onNavigate={onNavigate} />

      {/* SECTION 4 – RESEARCH FACILITIES */}
      <Facilities />

      {/* SECTION 5 – RESEARCH SERVICES */}
      <Services onNavigate={onNavigate} />

      {/* SECTION 6 – RESEARCH PUBLICATIONS */}
      <Publications
        compact
        onViewAll={() => onNavigate('/publications')}
        onRequestReprints={() => onNavigate('/contact')}
      />

      {/* SECTION 7 – ACADEMIC ACTIVITIES AND WORKSHOPS */}
      <AcademicActivities />
      <Sustainability />

      {/* SECTION 8 – CONTACT AND LOCATION */}
      <Contact />
    </>
  );
}
