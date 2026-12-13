import { MRC_ASSETS } from '../lib/constants';
import type { RoutePath } from '../lib/seo';

export interface ResearchArea {
  number: string;
  id: string;
  routePath: RoutePath;
  title: string;
  description: string;
  focusPoints: string[];
  image: string;
  imagePosition: string;
  imageAlt: string;
}

export interface FacilityItem {
  number: string;
  id: string;
  title: string;
  description: string;
  image: string;
  imagePosition: string;
  imageAlt: string;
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
    number: '06',
    id: 'solid-state-electrolytes',
    routePath: '/research/solid-state-electrolytes',
    title: 'Solid-State Electrolytes',
    description:
      'Composite, ceramic, and polymer solid electrolytes offering high ionic conductivity, dendrite resistance, and superior interfacial stability.',
    focusPoints: [
      'Composite & ceramic ion-conducting matrices',
      'Polymer solid electrolyte membranes',
      'Dendrite suppression & electrode–electrolyte interfaces',
    ],
    image: MRC_ASSETS.labPelletPress,
    imagePosition: 'object-center',
    imageAlt:
      'Hydraulic pellet press compacting solid-state electrolyte discs for characterization at MRC',
  },
  {
    number: '07',
    id: 'advanced-battery-technologies',
    routePath: '/research/advanced-battery-technologies',
    title: 'Advanced Battery Technologies',
    description:
      'Lithium-ion, Sodium-ion, coin cells, and pouch cell prototypes with extended cycle retention.',
    focusPoints: [
      'Lithium-ion & Sodium-ion energy storage chemistries',
      'Coin cell and prototype cell fabrication',
      'Cycle-life stability and electrochemical kinetics evaluation',
    ],
    image: MRC_ASSETS.labPowerLoad,
    imagePosition: 'object-[center_60%]',
    imageAlt:
      'DC regulated power supply and electronic load testing setup for battery research at MRC',
  },
  {
    number: '08',
    id: 'supercapacitors-pseudocapacitors',
    routePath: '/research/supercapacitors-pseudocapacitors',
    title: 'Supercapacitors & Pseudocapacitors',
    description:
      'High-rate charge transport architectures for pulsed power storage devices.',
    focusPoints: [
      'Electric double-layer & pseudocapacitive electrodes',
      'High-rate charge-discharge transport evaluation',
      'Pulsed power storage device characterization',
    ],
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_58%]',
    imageAlt:
      'Electrochemical impedance analyzer and workstation characterizing capacitive energy storage at MRC',
  },
  {
    number: '09',
    id: 'functional-polymers-nanocomposites',
    routePath: '/research/functional-polymers-nanocomposites',
    title: 'Functional Polymers & Nanocomposites',
    description:
      'Polymer blend matrices, biodegradable ionic systems, and thin-film characterization.',
    focusPoints: [
      'Polymer blend & nanocomposite host matrices',
      'Biodegradable ionic conducting polymer systems',
      'Thin-film preparation and structural characterization',
    ],
    image: MRC_ASSETS.labStirringAndOvens,
    imagePosition: 'object-[center_52%]',
    imageAlt:
      'Synthesis bench with stirring systems and precision laboratory ovens for polymer films at MRC',
  },
  {
    number: '10',
    id: 'fuel-cells-clean-hydrogen',
    routePath: '/research/fuel-cells-clean-hydrogen',
    title: 'Fuel Cells & Clean Hydrogen',
    description:
      'Proton/anion exchange membranes and electrocatalyst performance analysis.',
    focusPoints: [
      'Proton exchange (PEM) & anion exchange membranes',
      'Electrocatalyst activity and stability evaluation',
      'Clean hydrogen conversion pathway studies',
    ],
    image: MRC_ASSETS.labFuelCellBench,
    imagePosition: 'object-[center_62%]',
    imageAlt:
      'Nafion 212 membrane fuel cell testing bench with multimeters and electronic load at MRC',
  },
];

export const LABORATORY_FACILITIES: FacilityItem[] = [
  {
    number: '01',
    id: 'eis',
    title: 'Electrochemical Impedance Spectroscopy (EIS)',
    description:
      'Precision impedance analyzers for ionic conductivity, bulk resistance, and charge-transfer kinetics.',
    image: MRC_ASSETS.labImpedanceWorkstation,
    imagePosition: 'object-[center_58%]',
    imageAlt:
      'Actual MRC Electrochemical Impedance Spectroscopy analyzer and logging workstation',
  },
  {
    number: '02',
    id: 'precision-ovens',
    title: 'Precision Laboratory and Air Ovens',
    description:
      'Controlled thermal conditioning, moisture removal, and annealing.',
    image: MRC_ASSETS.labOvensDetail,
    imagePosition: 'object-[center_50%]',
    imageAlt:
      'Actual MRC precision laboratory hot air oven and vacuum oven setup',
  },
  {
    number: '03',
    id: 'stirring-agitation',
    title: 'High-Precision Stirring and Agitation Systems',
    description:
      'Temperature-regulated magnetic stirrers and overhead agitators for homogeneous synthesis.',
    image: MRC_ASSETS.labStirringAndOvens,
    imagePosition: 'object-[center_52%]',
    imageAlt:
      'Actual MRC temperature-regulated magnetic stirrers along the synthesis bench',
  },
  {
    number: '04',
    id: 'data-acquisition',
    title: 'Advanced Data Acquisition Workstations',
    description:
      'Multi-channel real-time electrochemical telemetry and logging systems.',
    image: MRC_ASSETS.labFuelCellBench,
    imagePosition: 'object-[center_62%]',
    imageAlt:
      'Actual MRC multi-channel electrochemical load and data acquisition workstation',
  },
];

export const LAB_GALLERY_PHOTOS: LabGalleryPhoto[] = [
  {
    id: 'pellet-press',
    src: MRC_ASSETS.labPelletPress,
    position: 'object-center',
    title: 'Pellet Compaction Press',
    caption:
      'Laboratory press for compacting solid-state electrolyte pellets.',
  },
  {
    id: 'power-load',
    src: MRC_ASSETS.labPowerLoad,
    position: 'object-[center_60%]',
    title: 'Power Supply & Electronic Load Bench',
    caption:
      'Voltage and load characterization setup for membrane and cell evaluation.',
  },
  {
    id: 'library-archive',
    src: MRC_ASSETS.labLibrary,
    position: 'object-center',
    title: 'Solid-State Ionics Reference Library',
    caption:
      'Reference monographs, proceedings, and experimental records at MRC.',
  },
];

export const COLLABORATION_SERVICES = [
  {
    number: '01',
    title: 'Research Testing Services',
    description:
      'Dedicated electrochemical characterization and material testing schedules tailored for M.Sc, M.Phil, and Ph.D. scholars.',
    subjectPreset: 'Research Testing Services Enquiry',
  },
  {
    number: '02',
    title: 'Scientific Consultation',
    description:
      'Direct guidance on experimental design, electrolyte formulation, synthesis pathways, and data interpretation.',
    subjectPreset: 'Scientific Consultation Request',
  },
  {
    number: '03',
    title: 'Detailed Analysis Reports',
    description:
      'Structured impedance, conductivity, and experimental characterization datasets prepared for academic review and thesis documentation.',
    subjectPreset: 'Detailed Analysis Reports Enquiry',
  },
  {
    number: '04',
    title: 'Research Collaboration',
    description:
      'Collaborative scientific investigations supporting institutional departments and clean-energy materials researchers.',
    subjectPreset: 'Research Collaboration Enquiry',
  },
  {
    number: '05',
    title: 'Joint Research Ventures',
    description:
      'Collaborative investigations with university departments, national laboratories, and clean-energy research groups.',
    subjectPreset: 'Joint Research Ventures Enquiry',
  },
  {
    number: '06',
    title: 'MoU Opportunities',
    description:
      'Institutional Memoranda of Understanding enabling sustained faculty exchange, shared instrumentation access, and scholar training.',
    subjectPreset: 'MoU Opportunities Enquiry',
  },
  {
    number: '07',
    title: 'Funded Project Support',
    description:
      'Technical and analytical collaboration supporting sponsored national and international materials science grants.',
    subjectPreset: 'Funded Project Support Enquiry',
  },
] as const;

export const FOUNDER_PROFILE = {
  name: 'Prof. S. Selvasekarapandian',
  designations: [
    'Founder & Director, Materials Research Center, Coimbatore.',
    'Emeritus Professor (Honorary), Department of Physics, Bharathiar University, Coimbatore.',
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
      label: 'M.Phil Candidates Guided',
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
