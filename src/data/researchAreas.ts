import { MRC_ASSETS } from '../lib/constants';
import type { RoutePath } from '../lib/seo';

export interface ResearchArea {
  number: string;
  id: string;
  routePath: RoutePath;
  subtitle: string;
  title: string;
  description: string;
  focusPoints: string[];
  methodology: string[];
  imageAlt: string;
  schematicType: 'electrolyte' | 'battery' | 'supercapacitor' | 'polymer' | 'fuelcell';
}

export interface FacilityItem {
  number: string;
  id: string;
  title: string;
  equipmentTag: string;
  description: string;
  specs: string[];
  image: string;
  imagePosition: string;
  imageAlt: string;
  schematicType: 'eis' | 'oven' | 'stirrer' | 'workstation';
}

export interface LabGalleryPhoto {
  id: string;
  src: string;
  position: string;
  title: string;
  caption: string;
}

export interface AcademicStat {
  value: string;
  label: string;
  prominent?: boolean;
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    number: '01',
    id: 'solid-state-electrolytes',
    routePath: '/research/solid-state-electrolytes',
    subtitle: 'Ionic Transport & Solid Matrices',
    title: 'Solid-State Electrolytes',
    description:
      'Composite, ceramic, and polymer solid electrolytes engineered for high ambient ionic conductivity, dendrite suppression, and robust electrode–electrolyte interfacial stability.',
    focusPoints: [
      'Composite & ceramic ion-conducting matrices',
      'Biopolymer & synthetic polymer solid electrolyte membranes',
      'Dendrite resistance & bulk/grain-boundary interfacial stability',
    ],
    methodology: [
      'Complex Impedance Spectroscopy (EIS)',
      'Transference Number & Dielectric Relaxation',
      'Arrhenius Activation Energy Mapping',
    ],
    imageAlt:
      'Scientific illustration of solid-state crystalline lattice and mobile cation hopping pathways',
    schematicType: 'electrolyte',
  },
  {
    number: '02',
    id: 'advanced-battery-technologies',
    routePath: '/research/advanced-battery-technologies',
    subtitle: 'Electrochemical Energy Storage',
    title: 'Advanced Battery Technologies',
    description:
      'Lithium-ion, Sodium-ion, proton-conducting, and magnesium-ion cell architectures fabricated as coin cells and laboratory prototypes with sustained cycle retention.',
    focusPoints: [
      'Lithium-ion, Sodium-ion & multi-valent battery chemistries',
      'Solid-state coin cell & prototype cell assembly',
      'Charge–discharge kinetics & cycle-life retention studies',
    ],
    methodology: [
      'Open Circuit Voltage & Load Profiling',
      'Galvanostatic Charge–Discharge Cycling',
      'Pelletized Solid-State Cell Fabrication',
    ],
    imageAlt:
      'Scientific illustration of advanced rocking-chair battery cell with solid electrolyte separator',
    schematicType: 'battery',
  },
  {
    number: '03',
    id: 'supercapacitors-pseudocapacitors',
    routePath: '/research/supercapacitors-pseudocapacitors',
    subtitle: 'High-Power Pulsed Storage',
    title: 'Supercapacitors & Pseudocapacitors',
    description:
      'Electric double-layer and reversible faradaic electrode–electrolyte architectures enabling rapid ion transport for high-power pulsed energy storage devices.',
    focusPoints: [
      'Electric double-layer (EDLC) & pseudocapacitive electrodes',
      'High-rate interfacial charge-discharge dynamics',
      'Solid-state & gel-polymer supercapacitor evaluation',
    ],
    methodology: [
      'Cyclic Voltammetry (CV) Kinetic Separation',
      'Specific Capacitance & Energy Density Evaluation',
      'Nyquist Low-Frequency Capacitive Response',
    ],
    schematicType: 'supercapacitor',
    imageAlt:
      'Scientific illustration of electric double-layer and pseudocapacitive charge transport at electrode interface',
  },
  {
    number: '04',
    id: 'functional-polymers-nanocomposites',
    routePath: '/research/functional-polymers-nanocomposites',
    subtitle: 'Macromolecular & Hybrid Systems',
    title: 'Functional Polymers & Nanocomposites',
    description:
      'Polymer blend matrices, biodegradable natural-polymer ionic systems, and inorganic nanofiller-reinforced thin films tailored for electrochemical devices.',
    focusPoints: [
      'Polymer blend & ceramic-nanofiller host matrices',
      'Biodegradable & bio-derived ionic conducting membranes',
      'Solution-cast thin-film preparation & structural analysis',
    ],
    methodology: [
      'Controlled Solution Casting & Thermal Annealing',
      'FTIR, XRD & Thermal Stability Correlation',
      'Amorphous Phase Enhancement Studies',
    ],
    imageAlt:
      'Scientific illustration of cross-linked functional polymer chains with dispersed ceramic nanoparticles',
    schematicType: 'polymer',
  },
  {
    number: '05',
    id: 'fuel-cells-clean-hydrogen',
    routePath: '/research/fuel-cells-clean-hydrogen',
    subtitle: 'Hydrogen & Membrane Conversion',
    title: 'Fuel Cells & Clean Hydrogen',
    description:
      'Proton-exchange (PEM) and anion-exchange (AEM) polymer electrolyte membranes evaluated alongside electrocatalyst performance and polarization characteristics.',
    focusPoints: [
      'Proton exchange (PEM) & anion exchange membrane development',
      'Electrocatalyst activity & membrane durability analysis',
      'Clean hydrogen conversion pathway & polarization studies',
    ],
    methodology: [
      'Nafion & Composite Membrane Benchmarking',
      'DC Electronic Load Polarization Curves',
      'Proton Conductivity & Water Uptake Testing',
    ],
    schematicType: 'fuelcell',
    imageAlt:
      'Scientific illustration of proton and anion exchange membrane in a clean hydrogen fuel cell',
  },
];

export const LABORATORY_FACILITIES: FacilityItem[] = [
  {
    number: '01',
    id: 'eis',
    title: 'Electrochemical Impedance Spectroscopy (EIS)',
    equipmentTag: 'ACTUAL MRC INSTRUMENTATION · COIMBATORE',
    description:
      'Precision impedance analyzer workstation for measuring ionic conductivity, bulk resistance (Rb), grain-boundary contributions, and charge-transfer kinetics across solid and polymer electrolytes.',
    specs: [
      'Frequency-resolved Nyquist (−Z″ vs. Z′) & Bode analysis',
      'Bulk & interfacial resistance extraction',
      'Conductivity vs. temperature Arrhenius profiling',
    ],
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_62%]',
    imageAlt:
      'Actual MRC Coimbatore Electrochemical Impedance Spectroscopy analyzer connected to desktop data acquisition workstation',
    schematicType: 'eis',
  },
  {
    number: '02',
    id: 'precision-ovens',
    title: 'Precision Laboratory & Air Ovens',
    equipmentTag: 'ACTUAL MRC INSTRUMENTATION · COIMBATORE',
    description:
      'NEWLAB hot air oven and INDFURR vacuum conditioning oven dedicated to controlled moisture removal, solvent evaporation, and thermal annealing of electrolyte films and ceramic pellets.',
    specs: [
      'NEWLAB digital hot air oven & INDFURR vacuum oven',
      'Vacuum-assisted moisture removal & annealing',
      'Paired with analytical balance for stoichiometric weighing',
    ],
    image: MRC_ASSETS.labOvensDetail,
    imagePosition: 'object-[center_50%]',
    imageAlt:
      'Actual MRC Coimbatore NEWLAB hot air oven, INDFURR vacuum oven with pressure gauge, and digital analytical balance',
    schematicType: 'oven',
  },
  {
    number: '03',
    id: 'stirring-agitation',
    title: 'High-Precision Stirring & Agitation Systems',
    equipmentTag: 'ACTUAL MRC INSTRUMENTATION · COIMBATORE',
    description:
      'Multi-station temperature-regulated magnetic hotplate stirrers enabling simultaneous homogeneous dissolution, polymer blending, and nanocomposite dispersion.',
    specs: [
      'Multi-unit synchronized thermal & RPM control',
      'Homogeneous polymer–salt complexation',
      'Continuous benchtop synthesis workflows',
    ],
    image: MRC_ASSETS.labStirringAndOvens,
    imagePosition: 'object-[center_52%]',
    imageAlt:
      'Actual MRC Coimbatore synthesis bench equipped with multiple digital magnetic hotplate stirrers and laboratory ovens',
    schematicType: 'stirrer',
  },
  {
    number: '04',
    id: 'data-acquisition',
    title: 'Advanced Data Acquisition Workstations',
    equipmentTag: 'ACTUAL MRC INSTRUMENTATION · COIMBATORE',
    description:
      'DC regulated power supply, DC electronic load, and multi-channel telemetry bench supporting fuel-cell polarization, Nafion membrane evaluation, and battery load-discharge logging.',
    specs: [
      'K-PAS DC Regulated Power Supply & Electronic Load',
      'Open-circuit voltage & resistive load sweeps',
      'Real-time impedance & electrochemical logging',
    ],
    image: MRC_ASSETS.labFuelCellBench,
    imagePosition: 'object-[center_65%]',
    imageAlt:
      'Actual MRC Coimbatore DC Regulated Power Supply, DC Electronic Load, digital multimeters, and Nafion 212 membrane test rig',
    schematicType: 'workstation',
  },
];

export const LAB_GALLERY_PHOTOS: LabGalleryPhoto[] = [
  {
    id: 'pellet-press',
    src: MRC_ASSETS.labPelletPress,
    position: 'object-center',
    title: 'Hydraulic Pellet Press & Die Assembly',
    caption:
      'Manual hydraulic press with calibrated tonnage gauge for compacting solid-state ceramic and composite electrolyte pellets.',
  },
  {
    id: 'power-load',
    src: MRC_ASSETS.labPowerLoad,
    position: 'object-[center_62%]',
    title: 'Fuel Cell & Battery Load Characterization Bench',
    caption:
      'DC electronic load and regulated power supply characterizing Nafion 212 proton-exchange membrane voltage–current response.',
  },
  {
    id: 'awards-cabinet',
    src: MRC_ASSETS.labAwardsShowcase,
    position: 'object-[center_42%]',
    title: 'Institutional Awards & International Conferences',
    caption:
      'Display showcase of international conference collaborations, lifetime honors, and Bharathiar University recognition at MRC.',
  },
  {
    id: 'publications-board',
    src: MRC_ASSETS.labPublicationsBoard,
    position: 'object-[center_45%]',
    title: 'Recent Publications Archive Board',
    caption:
      'Curated physical display of peer-reviewed journal articles published from Materials Research Center, Coimbatore.',
  },
];

export const COLLABORATION_SERVICES = [
  {
    number: '01',
    category: 'Laboratory Testing',
    title: 'Fast Turnaround Testing Slots',
    description:
      'Dedicated electrochemical impedance spectroscopy and material characterization schedules tailored for M.Sc., M.Phil., and Ph.D. research scholars.',
    subjectPreset: 'Laboratory Testing Slot Enquiry',
  },
  {
    number: '02',
    category: 'Analytical Reports',
    title: 'Detailed Analysis Reports',
    description:
      'Structured impedance, ionic conductivity, dielectric, and load-characteristic datasets formatted for academic review and thesis documentation.',
    subjectPreset: 'Electrochemical Analysis Report Enquiry',
  },
  {
    number: '03',
    category: 'Advisory',
    title: 'Scientific Consultation',
    description:
      'Direct guidance from senior researchers on experimental design, solid-electrolyte formulation, synthesis pathways, and Nyquist data interpretation.',
    subjectPreset: 'Scientific Consultation Request',
  },
  {
    number: '04',
    category: 'Research Partnerships',
    title: 'Joint Research Ventures',
    description:
      'Collaborative investigations with university physics and chemistry departments, national institutes, and clean-energy research groups.',
    subjectPreset: 'Joint Research Collaboration Proposal',
  },
  {
    number: '05',
    category: 'Institutional MoUs',
    title: 'MoU Opportunities',
    description:
      'Formal Memoranda of Understanding enabling sustained faculty exchange, shared instrumentation access, workshops, and scholar training.',
    subjectPreset: 'Institutional MoU Opportunity',
  },
  {
    number: '06',
    category: 'Scholar & Grant Support',
    title: 'Student & Funded Project Support',
    description:
      'Technical mentorship and analytical support for student dissertation work as well as sponsored national and international materials science grants.',
    subjectPreset: 'Student & Funded Project Support Enquiry',
  },
] as const;

export const FOUNDER_PROFILE = {
  name: 'Prof. S. Selvasekarapandian',
  designations: [
    'Emeritus Professor (Honorary), Department of Physics, Bharathiar University, Coimbatore',
    'Founder & Director, Material Research Center (MRC)',
  ],
  qualifications: [
    {
      degree: 'Ph.D. (Physics)',
      institution: 'Indian Institute of Technology, Chennai',
      period: '1977–1980',
    },
    {
      degree: 'M.Sc. (Physics)',
      institution: 'Indian Institute of Technology, Chennai',
      period: '1967–1969',
    },
  ],
  achievements: [
    {
      value: '409',
      label: 'Research Publications',
      prominent: true,
    },
    {
      value: '34',
      label: 'Ph.D. Candidates Guided',
    },
    {
      value: '36',
      label: 'M.Phil. Candidates Guided',
    },
    {
      value: '36',
      label: 'Years of Research Experience',
    },
    {
      value: '37',
      label: 'Years of Teaching Experience',
    },
  ] as AcademicStat[],
  fieldsOfResearch: [
    'Solid State Ionics and Biosensors',
    'Development of Image Screen Materials',
    'Radiation and Medical Physics',
    'Thermoluminescence',
    'Crystal Growth and its Characterization',
  ],
  recognition: {
    title: 'National Science Day 2026 — Certificate of Appreciation',
    issuer: 'Bharathiar University, Coimbatore',
    citation:
      "Recognized for being listed among The World's Top 2% Scientists (Career Scientist)",
    date: '28th February 2026',
  },
} as const;
