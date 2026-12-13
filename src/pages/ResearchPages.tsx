import { ArrowRight } from 'lucide-react';
import { Founder } from '../components/Founder';
import { InstitutionalStats } from '../components/InstitutionalStats';
import { ResearchAreas } from '../components/ResearchAreas';
import { Facilities } from '../components/Facilities';
import { ScientificImage } from '../components/ScientificImage';
import { MRC_ASSETS } from '../lib/constants';
import type { RoutePath } from '../lib/seo';

interface ResearchPagesProps {
  path: string;
  onNavigate: (path: RoutePath, sectionId?: string) => void;
}

const RESEARCH_DETAILS = {
  '/research/solid-state-electrolytes': {
    title: 'Solid-State Electrolytes',
    image: MRC_ASSETS.labPelletPress,
    imagePosition: 'object-center',
    imageAlt: 'Hydraulic pellet press compacting solid-state electrolyte discs at MRC Coimbatore',
    summary:
      'Solid-state electrolytes conduct ions through a solid medium and are studied as alternatives to liquid electrolytes in electrochemical energy-storage systems.',
    sections: [
      [
        'Ionic transport in solids',
        'Research questions include how composition, structure, temperature, and interfaces influence ionic transport. Conductivity measurements and impedance analysis help distinguish bulk and interfacial contributions.',
      ],
      [
        'Polymer and ceramic systems',
        'Polymer, ceramic, and composite electrolytes offer different processing and transport characteristics. Their evaluation considers material composition, structural properties, and compatibility with the electrochemical cell.',
      ],
      [
        'Evaluation and characterization',
        'Electrochemical impedance spectroscopy and complementary materials characterization examine resistance and interfacial response. Results depend on sample preparation and measurement conditions.',
      ],
    ],
  },
  '/research/advanced-battery-technologies': {
    title: 'Advanced Battery Technologies',
    image: MRC_ASSETS.labPowerLoad,
    imagePosition: 'object-[center_60%]',
    imageAlt: 'DC regulated power supply and electronic load testing battery cells at MRC',
    summary:
      'Battery research studies materials and electrochemical processes that govern charge storage, cell operation, stability, and performance over repeated cycling.',
    sections: [
      [
        'Materials and cell chemistry',
        'Electrode and electrolyte composition influence ion transport, capacity, voltage, and cell stability. Lithium-ion and sodium-ion systems are active research areas across the wider energy-storage field.',
      ],
      [
        'Cell configuration and testing',
        'Coin cells and other laboratory-scale configurations provide controlled settings for studying materials. Careful assembly, documented protocols, and appropriate controls support interpretable measurements.',
      ],
      [
        'Cycling and impedance',
        'Charge–discharge cycling and impedance measurements provide complementary views of electrochemical response under consistent test conditions.',
      ],
    ],
  },
  '/research/supercapacitors-pseudocapacitors': {
    title: 'Supercapacitors & Pseudocapacitors',
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_58%]',
    imageAlt: 'Electrochemical impedance spectroscopy workstation at MRC Coimbatore',
    summary:
      'Supercapacitors store energy through interfacial charge separation and, in pseudocapacitive materials, fast surface or near-surface redox processes.',
    sections: [
      [
        'Charge-storage mechanisms',
        'Electric double-layer capacitance arises from charge separation at an electrode–electrolyte interface. Pseudocapacitance involves rapid, reversible faradaic reactions distinct from bulk phase transformations.',
      ],
      [
        'Electrode materials',
        'Porous carbons, transition-metal compounds, and conducting polymers are investigated for capacitive energy storage where surface area, porosity, and electrolyte affect measured response.',
      ],
      [
        'Electrochemical evaluation',
        'Cyclic voltammetry, galvanostatic charge–discharge, and impedance spectroscopy are used alongside reported scan rates, current densities, mass loading, and cell configuration.',
      ],
    ],
  },
  '/research/functional-polymers-nanocomposites': {
    title: 'Functional Polymers & Nanocomposites',
    image: MRC_ASSETS.labStirringAndOvens,
    imagePosition: 'object-[center_52%]',
    imageAlt: 'Multi-station stirring and laboratory drying ovens for polymer synthesis at MRC',
    summary:
      'Functional polymers and polymer nanocomposites are investigated for tunable electrical, ionic, thermal, and mechanical properties in materials and energy applications.',
    sections: [
      [
        'Polymer electrolyte systems',
        'Polymer hosts and incorporated salts or additives affect chain mobility and ion transport. Composition, processing, and temperature remain key variables when interpreting conductivity.',
      ],
      [
        'Nanocomposite interfaces',
        'Adding a dispersed nanoscale phase changes polymer structure and interfacial interactions depending on filler chemistry, loading, dispersion, and compatibility with the host matrix.',
      ],
      [
        'Preparation and characterization',
        'Reproducible sample preparation and complementary structural, thermal, and electrochemical methods relate measured properties to material composition and processing.',
      ],
    ],
  },
  '/research/fuel-cells-clean-hydrogen': {
    title: 'Fuel Cells & Clean Hydrogen',
    image: MRC_ASSETS.labFuelCellBench,
    imagePosition: 'object-[center_62%]',
    imageAlt: 'Nafion 212 proton-exchange membrane test rig and electronic load at MRC Coimbatore',
    summary:
      'Fuel-cell research examines electrochemical conversion of chemical energy, including the roles of ion-conducting membranes, electrodes, and catalysts.',
    sections: [
      [
        'Membrane and ion transport',
        'Proton- and anion-exchange membranes transport charge through different ionic species. Conductivity, hydration, chemical stability, and operating conditions are key considerations.',
      ],
      [
        'Electrodes and catalysts',
        'Electrode structure and catalyst composition influence reaction kinetics and durability. Electrochemical methods characterize activity and changes during operation.',
      ],
      [
        'Hydrogen and energy systems',
        'Fuel-cell materials research addresses ion-exchange membranes and catalyst components used in clean hydrogen conversion systems.',
      ],
    ],
  },
  '/research/electrochemical-impedance-spectroscopy': {
    title: 'Electrochemical Impedance Spectroscopy',
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_58%]',
    imageAlt: 'Impedance spectroscopy analyzer and logging PC at MRC Coimbatore',
    summary:
      'Electrochemical impedance spectroscopy (EIS) applies a small sinusoidal perturbation across a range of frequencies to study the response of an electrochemical system.',
    sections: [
      [
        'Frequency-dependent response',
        'The measured complex impedance contains magnitude and phase information reflecting processes with distinct characteristic time scales.',
      ],
      [
        'Ionic conductivity measurements',
        'For a sample with known geometry, bulk resistance relates directly to ionic conductivity, dependent on electrode contact, sample dimensions, temperature control, and equivalent-circuit modeling.',
      ],
      [
        'Careful interpretation',
        'Nyquist and Bode plots are evaluated alongside measurement settings, cell configuration, fitting methods, and uncertainty.',
      ],
    ],
  },
} as const;

export function ResearchLandingPage({ onNavigate }: ResearchPagesProps) {
  return (
    <>
      <section className="bg-[#F8F7F2] py-14 lg:py-20 border-b border-[#E8E5DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
            Research Expertise · Coimbatore
          </p>
          <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#252525] leading-tight">
            Advanced Materials Research &amp; Scientific Innovation
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77746D] max-w-2xl leading-relaxed">
            Explore MRC’s verified research domains spanning solid-state ionics, physics, functional polymers, batteries, supercapacitors, and clean hydrogen fuel cells.
          </p>
        </div>
      </section>
      <ResearchAreas onNavigate={onNavigate} />
      <Facilities compact onNavigate={onNavigate} />
    </>
  );
}

export function ResearchDetailPage({ path, onNavigate }: ResearchPagesProps) {
  const detail = RESEARCH_DETAILS[path as keyof typeof RESEARCH_DETAILS];
  if (!detail) return null;

  return (
    <article className="bg-[#FFFFFF]">
      <header className="bg-[#F8F7F2] py-14 lg:py-20 border-b border-[#E8E5DD]">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-[#A88954] mb-3">
            MRC Research Area · Coimbatore
          </p>
          <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#252525] leading-tight">
            {detail.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#77746D] max-w-3xl leading-relaxed">
            {detail.summary}
          </p>
        </div>
      </header>
      <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="mb-10 aspect-[16/9] border border-[#E8E5DD] overflow-hidden bg-[#252525]">
          <ScientificImage
            src={detail.image}
            alt={detail.imageAlt}
            className={`w-full h-full object-cover ${detail.imagePosition}`}
            eager
          />
        </div>
        <div className="space-y-8">
          {detail.sections.map(([heading, content]) => (
            <section key={heading} className="border-b border-[#E8E5DD] pb-7 last:border-b-0">
              <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#252525] mb-3">
                {heading}
              </h2>
              <p className="text-base text-[#77746D] leading-relaxed">{content}</p>
            </section>
          ))}
        </div>
        <div className="mt-10 border-t border-[#E8E5DD] pt-7 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#1E3A2F] text-[#F8F7F2] text-sm font-medium hover:bg-[#14271F] transition-colors cursor-pointer"
          >
            <span>Contact MRC About {detail.title}</span>
            <ArrowRight className="w-4 h-4 text-[#C8A464]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/research')}
            className="text-sm font-medium text-[#252525] hover:text-[#A88954] cursor-pointer"
          >
            Explore All Research Areas →
          </button>
        </div>
      </div>
    </article>
  );
}

export function FounderPage({ onNavigate }: ResearchPagesProps) {
  return (
    <>
      <Founder asHero onNavigate={onNavigate} />
      <InstitutionalStats />
    </>
  );
}
