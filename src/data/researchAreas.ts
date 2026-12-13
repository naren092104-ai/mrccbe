import { MRC_ASSETS } from '../lib/constants';

export interface ResearchArea {
  number: string;
  id: string;
  title: string;
  description: string;
  focusPoints: string[];
  image?: string;
  imageAlt: string;
  schematicType: 'electrolyte' | 'battery' | 'supercapacitor' | 'polymer' | 'fuelcell';
}

export interface FacilityItem {
  number: string;
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  schematicType: 'eis' | 'oven' | 'stirrer' | 'workstation';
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
    title: 'Solid-State Electrolytes',
    description:
      'Composite, ceramic, and polymer solid electrolytes offering high ionic conductivity, dendrite resistance, and superior interfacial stability.',
    focusPoints: [
      'Composite & ceramic ion-conducting matrices',
      'Polymer solid electrolyte membranes',
      'Dendrite suppression & electrode-electrolyte interfaces',
    ],
    image: MRC_ASSETS.researchBattery,
    imageAlt:
      'Solid-state ceramic electrolyte discs and polymer electrolyte membranes prepared for electrochemical testing',
    schematicType: 'electrolyte',
  },
  {
    number: '02',
    id: 'advanced-battery-technologies',
    title: 'Advanced Battery Technologies',
    description:
      'Lithium-ion, Sodium-ion, coin cells, and pouch cell prototypes with extended cycle retention.',
    focusPoints: [
      'Lithium-ion & Sodium-ion energy storage chemistries',
      'Coin cell and pouch cell prototype fabrication',
      'Cycle-life stability and electrochemical kinetics evaluation',
    ],
    image: MRC_ASSETS.heroLab,
    imageAlt:
      'Advanced battery research bench with electrochemical testing instrumentation and inert glovebox',
    schematicType: 'battery',
  },
  {
    number: '03',
    id: 'supercapacitors-pseudocapacitors',
    title: 'Supercapacitors & Pseudocapacitors',
    description:
      'High-rate charge transport architectures for pulsed power storage devices.',
    focusPoints: [
      'Electric double-layer & pseudocapacitive electrodes',
      'High-rate charge-discharge transport evaluation',
      'Pulsed power storage device characterization',
    ],
    schematicType: 'supercapacitor',
    imageAlt: 'High-rate charge transport schematic for supercapacitors and pseudocapacitors',
  },
  {
    number: '04',
    id: 'functional-polymers-nanocomposites',
    title: 'Functional Polymers & Nanocomposites',
    description:
      'Polymer blend matrices, biodegradable ionic systems, and thin-film characterization.',
    focusPoints: [
      'Polymer blend & nanocomposite host matrices',
      'Biodegradable ionic conducting polymer systems',
      'Thin-film preparation and structural characterization',
    ],
    image: MRC_ASSETS.aboutLab,
    imageAlt:
      'Analytical laboratory bench for polymer electrolyte thin-film synthesis and characterization',
    schematicType: 'polymer',
  },
  {
    number: '05',
    id: 'fuel-cells-clean-hydrogen',
    title: 'Fuel Cells & Clean Hydrogen',
    description:
      'Proton/anion exchange membranes and electrocatalyst performance analysis.',
    focusPoints: [
      'Proton exchange (PEM) & anion exchange membranes',
      'Electrocatalyst activity and stability evaluation',
      'Clean hydrogen conversion pathway studies',
    ],
    schematicType: 'fuelcell',
    imageAlt: 'Proton and anion exchange membrane schematic for fuel cell research',
  },
];

export const LABORATORY_FACILITIES: FacilityItem[] = [
  {
    number: '01',
    id: 'eis',
    title: 'Electrochemical Impedance Spectroscopy (EIS)',
    description:
      'Precision impedance analyzers for ionic conductivity, bulk resistance, and charge-transfer kinetics.',
    image: MRC_ASSETS.facilityEis,
    imageAlt:
      'Electrochemical Impedance Spectroscopy analyzer connected to an electrochemical cell and Nyquist plot analysis workstation',
    schematicType: 'eis',
  },
  {
    number: '02',
    id: 'precision-ovens',
    title: 'Precision Laboratory & Air Ovens',
    description:
      'Controlled thermal conditioning, moisture removal, and annealing.',
    image: MRC_ASSETS.facilityThermal,
    imageAlt:
      'Precision stainless-steel laboratory drying oven and controlled thermal conditioning station',
    schematicType: 'oven',
  },
  {
    number: '03',
    id: 'stirring-agitation',
    title: 'High-Precision Stirring & Agitation Systems',
    description:
      'Temperature-regulated magnetic stirrers and overhead agitators for homogeneous synthesis.',
    image: MRC_ASSETS.facilityThermal,
    imageAlt:
      'Temperature-regulated magnetic hotplate stirrers homogenizing polymer electrolyte solutions',
    schematicType: 'stirrer',
  },
  {
    number: '04',
    id: 'data-acquisition',
    title: 'Advanced Data Acquisition Workstations',
    description:
      'Multi-channel real-time electrochemical telemetry and logging systems.',
    image: MRC_ASSETS.facilityEis,
    imageAlt:
      'Multi-channel electrochemical data acquisition and impedance spectrum logging workstation',
    schematicType: 'workstation',
  },
];

export const COLLABORATION_SERVICES = [
  {
    number: '01',
    title: 'Fast Turnaround Testing Slots',
    description:
      'Dedicated electrochemical characterization and material testing schedules tailored for M.Sc, M.Phil, and Ph.D. scholars.',
  },
  {
    number: '02',
    title: 'Detailed Analysis Reports',
    description:
      'Structured impedance, conductivity, and experimental characterization datasets prepared for academic review and thesis documentation.',
  },
  {
    number: '03',
    title: 'Scientific Consultation',
    description:
      'Direct guidance on experimental design, electrolyte formulation, synthesis pathways, and data interpretation.',
  },
  {
    number: '04',
    title: 'Joint Research Ventures',
    description:
      'Collaborative investigations with university departments, national laboratories, and clean-energy research groups.',
  },
  {
    number: '05',
    title: 'MoU Opportunities',
    description:
      'Institutional Memoranda of Understanding enabling sustained faculty exchange, shared instrumentation access, and scholar training.',
  },
  {
    number: '06',
    title: 'Funded Project Support',
    description:
      'Technical and analytical collaboration supporting sponsored national and international materials science grants.',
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
