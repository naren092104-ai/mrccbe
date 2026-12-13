import { ArrowRight } from 'lucide-react';
import { Founder } from '../components/Founder';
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
      'Solid-state electrolytes conduct ions through a solid medium and are studied as safer, thermally stable alternatives to volatile liquid electrolytes in electrochemical energy-storage systems.',
    sections: [
      [
        'Ionic transport in solids',
        'Research questions include how composition, crystal structure, polymer chain dynamics, temperature, and interfaces influence ionic transport. Conductivity measurements and impedance analysis distinguish bulk and interfacial contributions.',
      ],
      [
        'Polymer, ceramic & composite systems',
        'Polymer, ceramic, and composite electrolytes offer distinct processing and ion-transport characteristics. Their evaluation considers host–salt complexation, structural properties, and compatibility with electrode interfaces.',
      ],
      [
        'Evaluation and characterization',
        'Electrochemical impedance spectroscopy and complementary structural/thermal methods examine bulk resistance and interfacial response under controlled laboratory conditions.',
      ],
    ],
  },
  '/research/advanced-battery-technologies': {
    title: 'Advanced Battery Technologies',
    image: MRC_ASSETS.labPowerLoad,
    imagePosition: 'object-[center_60%]',
    imageAlt: 'DC regulated power supply and electronic load testing battery cells at MRC',
    summary:
      'Battery research studies electrode and solid-electrolyte materials and electrochemical processes governing charge storage, open-circuit stability, and cycle retention.',
    sections: [
      [
        'Materials and cell chemistry',
        'Electrode and electrolyte composition influence ion transport, operating voltage, and structural reversibility across Lithium-ion, Sodium-ion, and solid-state cell systems.',
      ],
      [
        'Cell configuration and testing',
        'Pelletized solid-state cells, coin cells, and controlled bench configurations provide reproducible environments for studying electrochemical storage mechanisms.',
      ],
      [
        'Cycling and impedance',
        'Charge–discharge profiling, DC electronic load testing, and impedance spectroscopy provide complementary views of internal resistance and electrochemical kinetics.',
      ],
    ],
  },
  '/research/supercapacitors-pseudocapacitors': {
    title: 'Supercapacitors & Pseudocapacitors',
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_58%]',
    imageAlt: 'Electrochemical impedance spectroscopy workstation at MRC Coimbatore',
    summary:
      'Supercapacitors store energy through interfacial electrostatic charge separation and, in pseudocapacitive materials, rapid reversible surface or near-surface faradaic processes.',
    sections: [
      [
        'Charge-storage mechanisms',
        'Electric double-layer capacitance arises from ion adsorption at high-surface-area interfaces, whereas pseudocapacitance involves fast reversible surface redox reactions.',
      ],
      [
        'Electrode & electrolyte pairing',
        'Carbonaceous frameworks, transition-metal compounds, and polymer-gel electrolytes affect rate capability, power density, and cyclic endurance.',
      ],
      [
        'Electrochemical evaluation',
        'Cyclic voltammetry, galvanostatic charge–discharge, and low-frequency impedance spectroscopy quantify capacitive behavior and equivalent series resistance.',
      ],
    ],
  },
  '/research/functional-polymers-nanocomposites': {
    title: 'Functional Polymers & Nanocomposites',
    image: MRC_ASSETS.labStirringAndOvens,
    imagePosition: 'object-[center_52%]',
    imageAlt: 'Multi-station stirring and laboratory drying ovens for polymer synthesis at MRC',
    summary:
      'Functional polymers, bio-derived polymer hosts, and ceramic nanocomposites are investigated for tunable ionic, electrical, thermal, and mechanical performance.',
    sections: [
      [
        'Polymer electrolyte systems',
        'Polymer blending, plasticization, and salt dissociation modulate segmental chain mobility and free-volume ion transport across ambient and elevated temperatures.',
      ],
      [
        'Nanocomposite interfaces',
        'Dispersed nanoscale ceramic fillers alter crystallinity and create high-conductivity interfacial pathways depending on dispersion and surface chemistry.',
      ],
      [
        'Preparation and characterization',
        'Solution-cast thin films dried under precision hot-air and vacuum conditions are correlated across structural, vibrational, and electrochemical measurements.',
      ],
    ],
  },
  '/research/fuel-cells-clean-hydrogen': {
    title: 'Fuel Cells & Clean Hydrogen',
    image: MRC_ASSETS.labFuelCellBench,
    imagePosition: 'object-[center_62%]',
    imageAlt: 'Nafion 212 proton-exchange membrane test rig and electronic load at MRC Coimbatore',
    summary:
      'Fuel-cell research examines electrochemical conversion of hydrogen and clean fuels, focusing on proton- and anion-exchange membranes, electrocatalysts, and polarization performance.',
    sections: [
      [
        'Membrane and ion transport',
        'Proton-exchange (PEM) and anion-exchange membranes conduct charge selectively while separating fuel and oxidant streams across controlled hydration states.',
      ],
      [
        'Electrodes and load polarization',
        'Controlled DC electronic load sweeps and open-circuit voltage measurements evaluate membrane-electrode assembly behavior against benchmark membranes such as Nafion.',
      ],
      [
        'Clean energy pathways',
        'Material-level improvements in membrane conductivity, chemical durability, and catalyst utilization contribute to sustainable hydrogen energy conversion.',
      ],
    ],
  },
  '/research/electrochemical-impedance-spectroscopy': {
    title: 'Electrochemical Impedance Spectroscopy',
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_58%]',
    imageAlt: 'Impedance spectroscopy analyzer and logging PC at MRC Coimbatore',
    summary:
      'Electrochemical impedance spectroscopy (EIS) applies small-amplitude sinusoidal perturbations across wide frequency ranges to resolve bulk, grain-boundary, and interfacial processes.',
    sections: [
      [
        'Frequency-dependent response',
        'Complex impedance data (Z′ and −Z″) separate relaxation processes occurring across distinct time constants using equivalent-circuit modeling.',
      ],
      [
        'Ionic conductivity measurements',
        'From bulk resistance (Rb) and sample thickness/area geometry, temperature-dependent ionic conductivity and Arrhenius activation energies are determined.',
      ],
      [
        'Rigorous interpretation',
        'Accurate Nyquist and Bode analysis requires controlled electrode contact, reproducible cell geometry, and documented fitting uncertainties.',
      ],
    ],
  },
} as const;

export function ResearchLandingPage({ onNavigate }: ResearchPagesProps) {
  return (
    <>
      <section className="bg-[#061D35] text-white py-14 lg:py-20 border-b border-[#092D50]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-3">
            Research Programmes · Coimbatore
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Areas of Scientific Research
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Explore MRC’s five core research divisions in solid-state ionics, functional polymers, energy storage cells, and electrochemical characterization.
          </p>
        </div>
      </section>
      <ResearchAreas onNavigate={onNavigate} />
      <Facilities />
    </>
  );
}

export function ResearchDetailPage({ path, onNavigate }: ResearchPagesProps) {
  const detail = RESEARCH_DETAILS[path as keyof typeof RESEARCH_DETAILS];
  if (!detail) return null;

  return (
    <article>
      <header className="bg-[#061D35] text-white py-14 lg:py-20 border-b border-[#092D50]">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-3">
            MRC Research Division · Coimbatore
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight">
            {detail.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            {detail.summary}
          </p>
        </div>
      </header>
      <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="mb-10 aspect-[16/9] border border-[#DDE5EE] overflow-hidden bg-[#061D35]">
          <ScientificImage
            src={detail.image}
            alt={detail.imageAlt}
            className={`w-full h-full object-cover ${detail.imagePosition}`}
            eager
          />
        </div>
        <div className="space-y-8">
          {detail.sections.map(([heading, content]) => (
            <section key={heading} className="border-b border-[#DDE5EE] pb-7 last:border-b-0">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#061D35] mb-3">
                {heading}
              </h2>
              <p className="text-base text-[#4A5B6E] leading-relaxed">{content}</p>
            </section>
          ))}
        </div>
        <div className="mt-10 border-t border-[#DDE5EE] pt-7 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#092D50] text-white text-sm font-medium hover:bg-[#1477B8] transition-colors cursor-pointer"
          >
            <span>Contact MRC About {detail.title}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/research')}
            className="text-sm font-medium text-[#092D50] hover:text-[#1477B8] cursor-pointer"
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
      <section className="bg-[#061D35] text-white py-12 lg:py-16 border-b border-white/15">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#00A6C7] mb-2">
            Faculty &amp; Academic Profile
          </p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Prof. S. Selvasekarapandian
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1]">
            Emeritus Professor (Honorary), Bharathiar University · Founder &amp; Director, Material Research Center, Coimbatore
          </p>
        </div>
      </section>
      <Founder onNavigate={onNavigate} />
    </>
  );
}
