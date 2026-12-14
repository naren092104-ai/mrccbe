export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

const SITE_ORIGIN = 'https://www.mrccbe.in';
const LOGO_URL = `${SITE_ORIGIN}/assets/webp/mrc-logo.webp`;

export const SEO_PAGES = {
  '/': {
    path: '/',
    title: 'Materials Research Center Coimbatore | MRC Official Website',
    description:
      'MRC – Materials Research Center, Coimbatore, focuses on materials research, solid-state ionics, advanced battery technologies, functional materials and scientific research.',
  },
  '/founder': {
    path: '/founder',
    title:
      'Prof. S. Selvasekarapandian | Founder & Director – Materials Research Center Coimbatore',
    description:
      'Academic profile of Prof. S. Selvasekarapandian, Emeritus Professor (Honorary), Department of Physics, Bharathiar University and Founder & Director, Materials Research Center, Coimbatore.',
  },
  '/about': {
    path: '/about',
    title:
      'About MRC | Materials Research Centre Coimbatore – Subramanian Thangathai Educational Trust',
    description:
      'Learn about MRC – Materials Research Center in Ramanathapuram, Coimbatore, Tamil Nadu, run by Subramanian Thangathai Educational Trust: mission, vision, and materials science leadership.',
  },
  '/research': {
    path: '/research',
    title:
      'Research Expertise | Material Science Research Coimbatore & Solid State Ionics Research',
    description:
      'Explore MRC research in Solid State Ionics, Biosensors, Image Screen Materials, Radiation & Medical Physics, Thermoluminescence, Crystal Growth, Solid-State Electrolytes, Batteries, Supercapacitors, Functional Polymers, and Fuel Cells.',
  },
  '/facilities': {
    path: '/facilities',
    title:
      'Research Facilities & Services | Electrochemical Characterization – MRC Coimbatore',
    description:
      'Explore verified laboratory facilities and research services at Materials Research Lab Coimbatore: Electrochemical Impedance Spectroscopy (EIS), Precision Air Ovens, Stirring Systems, and Data Acquisition Workstations.',
  },
  '/activities': {
    path: '/activities',
    title:
      'Academic Activities & Workshops | Materials Research Center Coimbatore',
    description:
      'Explore authentic academic workshops, seminars, conferences, and honors at MRC Coimbatore, including the Workshop on XRD and Its Applications and scientific recognitions.',
  },
  '/publications': {
    path: '/publications',
    title:
      '409 Research Publications | Materials Research Center Coimbatore – MRC',
    description:
      'Explore the 409 peer-reviewed research publications led by Prof. S. Selvasekarapandian at Materials Research Center Coimbatore, Tamil Nadu.',
  },
  '/contact': {
    path: '/contact',
    title:
      'Contact Materials Research Center Coimbatore | Research Laboratory Tamil Nadu',
    description:
      'Contact Materials Research Center (MRC) in Ramanathapuram, Coimbatore, Tamil Nadu for research testing services, scientific consultation, MoUs, and collaboration.',
  },
  '/research/solid-state-electrolytes': {
    path: '/research/solid-state-electrolytes',
    title:
      'Solid-State Electrolytes | Solid State Ionics Research – MRC Coimbatore',
    description:
      'Composite, ceramic, and polymer solid electrolytes studied at Materials Research Center Coimbatore for ionic conductivity and interfacial stability.',
  },
  '/research/advanced-battery-technologies': {
    path: '/research/advanced-battery-technologies',
    title:
      'Advanced Battery Technologies | Battery Research Laboratory – MRC Coimbatore',
    description:
      'Lithium-ion, Sodium-ion, coin cells, and prototype cell research at Battery Research Laboratory, Materials Research Center Coimbatore.',
  },
  '/research/supercapacitors-pseudocapacitors': {
    path: '/research/supercapacitors-pseudocapacitors',
    title:
      'Supercapacitors & Pseudocapacitors | Material Science Research Coimbatore',
    description:
      'High-rate electric double-layer and pseudocapacitive charge transport architectures evaluated at Materials Research Center Coimbatore.',
  },
  '/research/functional-polymers-nanocomposites': {
    path: '/research/functional-polymers-nanocomposites',
    title:
      'Functional Polymers & Nanocomposites | Advanced Materials Research India – MRC',
    description:
      'Polymer blend matrices, biodegradable ionic systems, and thin-film characterization at Materials Research Laboratory Tamil Nadu.',
  },
  '/research/fuel-cells-clean-hydrogen': {
    path: '/research/fuel-cells-clean-hydrogen',
    title:
      'Fuel Cells & Clean Hydrogen | Materials Research Centre Coimbatore – MRC',
    description:
      'Proton and anion exchange membranes and electrocatalyst performance research at Materials Research Center Coimbatore.',
  },
  '/research/electrochemical-impedance-spectroscopy': {
    path: '/research/electrochemical-impedance-spectroscopy',
    title:
      'Electrochemical Impedance Spectroscopy (EIS) | Electrochemical Characterization – MRC',
    description:
      'Precision Electrochemical Impedance Spectroscopy (EIS) for bulk resistance, ionic conductivity, and interfacial kinetics at MRC Coimbatore.',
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

export function getRouteUrl(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' ? '/' : `${normalized}/`;
}

export function getCanonicalUrl(page: PageSeo): string {
  return `${SITE_ORIGIN}${getRouteUrl(page.path)}`;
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
    `<meta property="og:site_name" content="MRC – Materials Research Center" />`,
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
      item: `${SITE_ORIGIN}/`,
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
      '@type': ['Organization', 'ResearchOrganization'],
      '@id': organizationId,
      name: 'MRC – Materials Research Center',
      alternateName: 'Materials Research Center Coimbatore',
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
        width: 512,
        height: 512,
      },
      image: LOGO_URL,
      email: 'materialresearchcentrecbe@gmail.com',
      telephone: '+91-9786854955',
      parentOrganization: {
        '@type': 'Organization',
        name: 'Subramanian Thangathai Educational Trust',
      },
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
      hasMap: 'https://www.google.com/maps?q=10.9953397,76.9987138&z=17',
      founder: { '@id': `${SITE_ORIGIN}/founder#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: 'MRC – Materials Research Center',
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
  ];

  if (page.path !== '/' && !page.noIndex) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }

  if (page.path === '/' || page.path === '/founder' || page.path === '/about') {
    graph.push({
      '@type': 'Person',
      '@id': `${SITE_ORIGIN}/founder#person`,
      name: 'Prof. S. Selvasekarapandian',
      jobTitle: ['Emeritus Professor (Honorary)', 'Founder & Director'],
      affiliation: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'Bharathiar University, Coimbatore',
          department: 'Department of Physics',
        },
        { '@id': organizationId },
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Indian Institute of Technology, Chennai',
      },
      image: `${SITE_ORIGIN}/assets/webp/founder-portrait-ivory.webp`,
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
  setMeta('meta[property="og:site_name"]', 'content', 'MRC – Materials Research Center');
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
