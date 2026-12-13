export const MRC_ASSETS = {
  logo: '/assets/aistudio/Logo_e8e21a96.jpeg',
  founderPhoto: '/assets/aistudio/Fiunder_27a34925.jpeg',
  founderCertificate: '/assets/aistudio/Certificate_05927ecd.png',
  heroLab: '/src/assets/images/hero_materials_lab_1797162400091.jpg',
  aboutLab: '/src/assets/images/about_characterization_lab_1797162399157.jpg',
  researchBattery: '/src/assets/images/research_battery_electrolytes_1797162399101.jpg',
  facilityEis: '/src/assets/images/facility_eis_instrumentation_1797162401065.jpg',
  facilityThermal: '/src/assets/images/facility_thermal_synthesis_1797162402629.jpg',
  sustainabilityEnergy: '/src/assets/images/sustainability_clean_energy_1797162401751.jpg',
} as const;

export const MRC_CONTACT = {
  organizationName: 'MATERIALS RESEARCH CENTER',
  shortName: 'MRC',
  tagline: 'Research | Innovation | Clean Energy | Sustainable Tomorrow',
  cityRegion: 'Coimbatore, Tamil Nadu, India',
  addressLines: [
    '200A, Thiruvalluvar Nagar,',
    'Ramanathapuram,',
    'Coimbatore – 641045,',
    'Tamil Nadu, India.',
  ],
  fullAddress:
    '200A, Thiruvalluvar Nagar, Ramanathapuram, Coimbatore – 641045, Tamil Nadu, India.',
  email: 'materialresearchcentrecbe@gmail.com',
  phoneDisplay: '+91 9786854955',
  phoneHref: 'tel:+919786854955',
  emailHref: 'mailto:materialresearchcentrecbe@gmail.com',
  whatsappNumber: '919786854955',
  whatsappDefaultMessage:
    'Hello MRC Team, I would like to know more about your research facilities and services.',
  mapsDirectUrl: 'https://www.google.com/maps?q=10.9953397,76.9987138&z=17',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=10.9953397,76.9987138&z=17&output=embed',
  coordinates: {
    lat: 10.9953397,
    lng: 76.9987138,
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? MRC_CONTACT.whatsappDefaultMessage;
  return `https://wa.me/${MRC_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return query ? `${MRC_CONTACT.emailHref}?${query}` : MRC_CONTACT.emailHref;
}
