export const MRC_ASSETS = {
  logo: '/assets/webp/mrc-logo.webp',
  logoFallback: '/assets/aistudio/Logo_e8e21a96.jpeg',
  founderPhoto: '/assets/webp/founder-portrait-ivory.webp',
  founderPhotoOriginal: '/assets/webp/founder-portrait.webp',
  founderAbdulKalam: '/assets/webp/founder-abdul-kalam.webp',
  founderAwardCert2014: '/assets/webp/founder-award-cert-2014.webp',
  founderAwardCeremony: '/assets/webp/founder-award-ceremony.webp',
  founderGoldMedal: '/assets/webp/founder-gold-medal.webp',
  founderCertificate: '/assets/webp/founder-certificate-2026.webp',
  sustainabilityEnergy: '/assets/webp/sustainability-clean-energy.webp',
  labReagents: '/assets/webp/lab-1.webp',
  labStirringAndOvens: '/assets/webp/lab-2.webp',
  labOvensDetail: '/assets/webp/lab-3.webp',
  labFuelCellBench: '/assets/webp/lab-4.webp',
  labLibrary: '/assets/webp/lab-5.webp',
  labPowerLoad: '/assets/webp/lab-6.webp',
  labImpedanceWorkstation: '/assets/webp/lab-7.webp',
  labPelletPress: '/assets/webp/lab-8.webp',
  labPublicationsBoard: '/assets/webp/lab-9.webp',
  labWorkshopBanner: '/assets/webp/lab-10.webp',
  labAwardsShowcase: '/assets/webp/lab-11.webp',
} as const;

export const MRC_CONTACT = {
  organizationName: 'MRC – Materials Research Center',
  fullTitle: 'Materials Research Center',
  trustName: 'Subramanian Thangathai Educational Trust',
  shortName: 'MRC',
  domain: 'https://www.mrccbe.in/',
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
