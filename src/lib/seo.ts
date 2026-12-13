export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

const SITE_ORIGIN = 'https://mrccbe.in';
const LOGO_URL = `${SITE_ORIGIN}/assets/webp/mrc-logo.webp`;

export const SEO_PAGES = {
  '/': {
    path: '/',
    title:
      'Materials Research Center Coimbatore | MRC – Solid State Ionics & Battery Research Laboratory',
    description:
      'Materials Research Center (MRC), Coimbatore, Tamil Nadu — an advanced materials research laboratory specializing in solid-state ionics research, battery technologies, electrochemical characterization, and clean energy research in India.',
  },
  '/about': {
    path: '/about',
    title:
      'About MRC | Materials Research Centre Coimbatore & Materials Research Laboratory Tamil Nadu',
    description:
      'Learn about Material Research Center (MRC) in Ramanathapuram, Coimbatore: institutional overview, research philosophy, electrochemical characterization, and academic leadership in Tamil Nadu.',
  },
  '/research': {
    path: '/research',
    title:
      'Advanced Materials Research India | Solid State Ionics & Battery Research Laboratory – MRC Coimbatore',
    description:
      'Explore MRC research programmes in solid-state electrolytes, advanced battery technologies, supercapacitors, functional polymers, nanocomposites, and clean hydrogen fuel cells in Coimbatore.',
  },
  '/founder': {
    path: '/founder',
    title:
      'Prof. S. Selvasekarapandian | Founder & Director, Materials Research Center Coimbatore',
    description:
      'Academic profile of Prof. S. Selvasekarapandian, Emeritus Professor (Honorary), Bharathiar University and Founder & Director of Material Research Center (MRC), Coimbatore.',
  },
  '/publications': {
    path: '/publications',
    title:
      '409 Research Publications | Materials Research Center Coimbatore – Solid State Ionics',
    description:
      'Explore the 409 peer-reviewed research publications led by Prof. S. Selvasekarapandian at Materials Research Center (MRC), Coimbatore, covering solid-state ionics, functional polymers, and applied physics.',
  },
  '/contact': {
    path: '/contact',
    title:
      'Contact Materials Research Center Coimbatore | Electrochemical Characterization & Lab Testing',
    description:
      'Contact Materials Research Lab (MRC) in Ramanathapuram, Coimbatore, Tamil Nadu for electrochemical impedance spectroscopy, battery research collaboration, MoUs, and scholar testing.',
  },
  '/research/solid-state-electrolytes': {
    path: '/research/solid-state-electrolytes',
    title:
      'Solid-State Electrolytes | Solid State Ionics Research – MRC Coimbatore',
    description:
      'Explore solid-state ionics research, polymer and ceramic electrolytes, ionic transport mechanisms, and electrochemical impedance evaluation at Materials Research Center Coimbatore.',
  },
  '/research/advanced-battery-technologies': {
    path: '/research/advanced-battery-technologies',
    title:
      'Advanced Battery Technologies | Battery Research Laboratory – MRC Coimbatore',
    description:
      'Explore MRC battery research laboratory investigations in Lithium-ion, Sodium-ion, solid-state coin cells, cycle retention, and electrochemical characterization in Coimbatore.',
  },
  '/research/supercapacitors-pseudocapacitors': {
    path: '/research/supercapacitors-pseudocapacitors',
    title:
      'Supercapacitors & Pseudocapacitors | Material Science Research Coimbatore – MRC',
    description:
      'Read about electric double-layer and pseudocapacitive energy storage, electrode materials, and electrochemical characterization at Materials Research Centre Coimbatore.',
  },
  '/research/functional-polymers-nanocomposites': {
    path: '/research/functional-polymers-nanocomposites',
    title:
      'Functional Polymers & Nanocomposites | Materials Research Laboratory Tamil Nadu – MRC',
    description:
      'Explore polymer electrolyte blends, biodegradable ionic systems, nanocomposites, and thin-film characterization at Materials Research Center, Coimbatore, Tamil Nadu.',
  },
  '/research/fuel-cells-clean-hydrogen': {
    path: '/research/fuel-cells-clean-hydrogen',
    title:
      'Fuel Cells & Clean Hydrogen | Advanced Materials Research India – MRC Coimbatore',
    description:
      'Learn about proton- and anion-exchange membranes, electrocatalyst analysis, and clean hydrogen conversion research at Materials Research Center in Coimbatore.',
  },
  '/research/electrochemical-impedance-spectroscopy': {
    path: '/research/electrochemical-impedance-spectroscopy',
    title:
      'Electrochemical Characterization & EIS | Materials Research Lab Coimbatore',
    description:
      'Understand electrochemical impedance spectroscopy (EIS) and bulk/interfacial ionic conductivity characterization at Materials Research Center, Coimbatore.',
  },
  '/404': {
    path: '/404',
    title: 'Page Not Found | Materials Research Center',
    description: 'The requested page could not be found on the MRC website.',
    noIndex: true,
  },
} satisfies Record<string, PageSeo>;

export type RoutePath = Exclude<keyof typeof SEO_PAGES, '/404'>;

export function getPageSeo(pathname: string): PageSeo {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return SEO_PAGES[normalized as keyof typeof SEO_PAGES] ?? SEO_PAGES['/404'];
}

export function getCanonicalUrl(page: PageSeo): string {
  return `${SITE_ORIGIN}${page.path === '/' ? '/' : page.path}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function renderSeoHead(pathname: string): string {
  const page = getPageSeo(pathname);
  const canonical = getCanonicalUrl(page);
  const image = page.image ?? LOGO_URL;
  const robots = page.noIndex ? 'noindex, nofollow' : 'index, follow';
  return [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Materials Research Center (MRC)" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');
}

export function renderStructuredData(pathname: string): string {
  const page = getPageSeo(pathname);
  const canonical = getCanonicalUrl(page);
  const organizationId = `${SITE_ORIGIN}/#organization`;
  const isResearchDetail = page.path.startsWith('/research/');

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_ORIGIN,
    },
    ...(isResearchDetail
      ? [
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Research',
            item: `${SITE_ORIGIN}/research`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.title.split('|')[0].trim(),
            item: canonical,
          },
        ]
      : page.path === '/'
        ? []
        : [
            {
              '@type': 'ListItem',
              position: 2,
              name: page.title.split('|')[0].trim(),
              item: canonical,
            },
          ]),
  ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'ResearchOrganization', 'LocalBusiness'],
      '@id': organizationId,
      name: 'Materials Research Center (MRC)',
      alternateName: [
        'Materials Research Centre Coimbatore',
        'Materials Research Center Coimbatore',
        'Materials Research Lab',
        'Material Research Center',
      ],
      url: SITE_ORIGIN,
      logo: { '@type': 'ImageObject', url: LOGO_URL },
      image: LOGO_URL,
      email: 'materialresearchcentrecbe@gmail.com',
      telephone: '+91-9786854955',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '200A, Thiruvalluvar Nagar, Ramanathapuram',
        addressLocality: 'Coimbatore',
        addressRegion: 'Tamil Nadu',
        postalCode: '641045',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 10.9953397,
        longitude: 76.9987138,
      },
      hasMap: 'https://www.google.com/maps?q=10.9953397,76.9987138',
      founder: { '@id': `${SITE_ORIGIN}/founder#person` },
      knowsAbout: [
        'Solid State Ionics Research',
        'Battery Research Laboratory',
        'Electrochemical Characterization',
        'Solid-State Electrolytes',
        'Functional Polymers & Nanocomposites',
        'Fuel Cells & Clean Hydrogen',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: SITE_ORIGIN,
      name: 'Materials Research Center (MRC) — mrccbe.in',
      publisher: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (page.path === '/founder' || page.path === '/about' || page.path === '/') {
    graph.push({
      '@type': 'Person',
      '@id': `${SITE_ORIGIN}/founder#person`,
      name: 'Prof. S. Selvasekarapandian',
      jobTitle: ['Emeritus Professor (Honorary)', 'Founder & Director'],
      affiliation: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Bharathiar University',
          department: 'Department of Physics',
        },
        { '@id': organizationId },
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Indian Institute of Technology Madras (IIT Chennai)',
      },
      image: `${SITE_ORIGIN}/assets/webp/founder-portrait-navy.webp`,
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function applyPageSeo(pathname: string): void {
  const page = getPageSeo(pathname);
  const canonical = getCanonicalUrl(page);
  const image = page.image ?? LOGO_URL;
  document.title = page.title;

  const setMeta = (selector: string, attribute: string, value: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(selector);
    if (!element) {
      element = document.createElement('meta');
      if (selector.startsWith('meta[property=')) {
        element.setAttribute('property', selector.match(/"([^"]+)"/)?.[1] ?? '');
      } else {
        element.name = selector.match(/"([^"]+)"/)?.[1] ?? '';
      }
      document.head.append(element);
    }
    element.setAttribute(attribute, value);
  };

  setMeta('meta[name="description"]', 'content', page.description);
  setMeta(
    'meta[name="robots"]',
    'content',
    page.noIndex ? 'noindex, nofollow' : 'index, follow'
  );
  setMeta('meta[property="og:type"]', 'content', 'website');
  setMeta('meta[property="og:site_name"]', 'content', 'Materials Research Center (MRC)');
  setMeta('meta[property="og:title"]', 'content', page.title);
  setMeta('meta[property="og:description"]', 'content', page.description);
  setMeta('meta[property="og:url"]', 'content', canonical);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[property="og:locale"]', 'content', 'en_IN');
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'content', page.title);
  setMeta('meta[name="twitter:description"]', 'content', page.description);
  setMeta('meta[name="twitter:image"]', 'content', image);

  let canonicalTag = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!canonicalTag) {
    canonicalTag = document.createElement('link');
    canonicalTag.rel = 'canonical';
    document.head.append(canonicalTag);
  }
  canonicalTag.href = canonical;

  let structuredData = document.getElementById(
    'structured-data'
  ) as HTMLScriptElement | null;
  if (!structuredData) {
    structuredData = document.createElement('script');
    structuredData.id = 'structured-data';
    structuredData.type = 'application/ld+json';
    document.head.append(structuredData);
  }
  structuredData.textContent = renderStructuredData(pathname);
}
