/**
 * Centralized SEO, AEO, and GEO Data Registry for Aubreys Building
 * Single source of truth for metadata, canonical URLs, and Schema.org Knowledge Graphs.
 */

export const SITE_URL = 'https://aubreysbuilding.com.au';
export const SITE_NAME = 'Aubreys Building';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/lake-barrington-1.jpg`;

export const BUSINESS_INFO = {
  name: 'Aubreys Building',
  legalName: 'Aubreys Building',
  founder: 'Jacob Aubrey Ray Steers',
  role: 'Licensed Builder & Master Carpenter',
  phone: '0476 119 012',
  phoneIntl: '+61476119012',
  email: 'jacob@aubreysbuilding.com.au',
  address: {
    street: 'Main Street',
    locality: 'Sheffield',
    region: 'TAS',
    postalCode: '7306',
    country: 'AU',
  },
  geo: {
    latitude: -41.3934,
    longitude: 146.3262,
  },
  serviceAreas: [
    'Sheffield',
    'Lake Barrington',
    'Devonport',
    'Latrobe',
    'Port Sorell',
    'Burnie',
    'Ulverstone',
    'Cradle Coast',
    'North West Coast Tasmania',
  ],
  priceRange: '$$',
  openingHours: 'Mo-Fr 07:00-17:00',
  sameAs: [
    'https://www.facebook.com/aubreysbuilding',
  ],
};

export interface PageSEO {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  datePublished?: string;
  dateModified?: string;
  keywords?: string[];
}

export const PAGES_SEO: Record<string, PageSEO> = {
  home: {
    title: 'Aubreys Building | Custom Carpentry & Precision Building Tasmania',
    description: 'Aubreys Building — licensed builder & precision carpentry team based in Sheffield, Tasmania. Specializing in custom hardwood decks, pergolas, renovations, and extensions.',
    canonicalPath: '/',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    datePublished: '2024-01-01',
    dateModified: '2026-10-12',
    keywords: [
      'builder Sheffield Tasmania',
      'custom deck builder Tasmania',
      'Lake Barrington decking',
      'carpenter Sheffield TAS',
      'pergola builder North West Tasmania',
      'home renovations Devonport Latrobe',
      'Jacob Aubrey Ray Steers',
    ],
  },
  'lake-barrington-deck': {
    title: 'Jarrah Deck Overlooking Lake Barrington | Aubreys Building',
    description: 'Case study: Custom hardwood Jarrah timber deck and matching balustrade built overlooking Lake Barrington, Tasmania by licensed builder Jacob Aubrey Ray Steers.',
    canonicalPath: '/lake-barrington-deck.html',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    datePublished: '2024-03-15',
    dateModified: '2026-10-12',
    keywords: ['Jarrah deck Lake Barrington', 'hardwood decking Tasmania', 'timber balustrade builder'],
  },
  'back-entrance-renovation': {
    title: 'Living Area & Gazebo Renovation in Sheffield | Aubreys Building',
    description: 'Case study: Rear entrance transformation featuring new lounge, laundry, WC, cavity slider framing, and onsite timber-truss gazebo in Sheffield, Tasmania.',
    canonicalPath: '/back-entrance-renovation.html',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    datePublished: '2024-06-20',
    dateModified: '2026-10-12',
    keywords: ['Sheffield home renovation', 'timber truss gazebo Tasmania', 'cavity slider extension'],
  },
  'pergola-replacement': {
    title: 'Pergola Makeover on North West Coast | Aubreys Building',
    description: 'Case study: Clean treated pine rafter pergola replacement anchored to classic brick residence on Tasmania’s North West Coast.',
    canonicalPath: '/pergola-replacement.html',
    ogImage: `${SITE_URL}/images/pergola-1.jpg`,
    datePublished: '2024-08-10',
    dateModified: '2026-10-12',
    keywords: ['pergola replacement Tasmania', 'treated pine pergola', 'outdoor living North West Coast'],
  },
  'bathroom-renovations': {
    title: 'Bathroom Renovations Devonport | Bathroom Renovator Tasmania | Aubreys Building',
    description: 'Licensed bathroom renovation in Devonport and North West Tasmania by Aubreys Building. Structural framing, cavity sliders, layout changes, and direct builder coordination.',
    canonicalPath: '/bathroom-renovations/',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'bathroom renovation Devonport',
      'bathroom renovations Devonport',
      'bathroom renovator Devonport',
      'bathroom renovation Tasmania',
      'Devonport bathroom builder',
      'wet area framing North West Tasmania',
    ],
  },
  'home-building': {
    title: 'Home Building Devonport & North West Tasmania | Custom Homes & Extensions | Aubreys Building',
    description: 'Custom home building, residential extensions, and precision carpentry across Devonport and North West Tasmania. Work directly with licensed builder Jacob Aubrey Ray Steers.',
    canonicalPath: '/home-building/',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'home building Devonport',
      'home builder Devonport Tasmania',
      'custom home builder North West Tasmania',
      'home extensions Devonport',
      'residential builder Sheffield Devonport',
    ],
  },
  'areas-we-serve': {
    title: 'Areas We Serve | North West Coast & Cradle Coast Tasmania | Aubreys Building',
    description: 'Licensed builder and master carpenter servicing Sheffield, Devonport, Latrobe, Ulverstone, Lake Barrington, Burnie, and North West Coast Tasmania.',
    canonicalPath: '/areas-we-serve/',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'builder North West Tasmania',
      'builder Devonport Latrobe Sheffield Ulverstone',
      'carpenter Cradle Coast Tasmania',
      'Aubreys Building service areas',
    ],
  },
  'area-devonport': {
    title: 'Builder & Bathroom Renovations Devonport Tasmania | Aubreys Building',
    description: 'Licensed bathroom renovations, custom home building, extensions, and structural carpentry in Devonport, Tasmania by Aubreys Building.',
    canonicalPath: '/areas-we-serve/devonport/',
    ogImage: `${SITE_URL}/images/pergola-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'builder Devonport Tasmania',
      'bathroom renovation Devonport',
      'home building Devonport',
      'carpenter Devonport TAS',
    ],
  },
  'area-latrobe': {
    title: 'Builder & Bathroom Renovations Latrobe Tasmania | Aubreys Building',
    description: 'Custom residential carpentry, home extensions, structural renovations, and bathroom renovations in Latrobe, Tasmania by Aubreys Building.',
    canonicalPath: '/areas-we-serve/latrobe/',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'builder Latrobe Tasmania',
      'bathroom renovation Latrobe',
      'home building Latrobe TAS',
      'carpenter Latrobe Tasmania',
    ],
  },
  'area-sheffield': {
    title: 'Builder & Carpentry Services Sheffield Tasmania (7306) | Aubreys Building',
    description: 'Based in Sheffield, TAS 7306. Custom home extensions, timber-truss gazebos, hardwood decks, and bathroom renovations by licensed builder Jacob Aubrey Ray Steers.',
    canonicalPath: '/areas-we-serve/sheffield/',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'builder Sheffield Tasmania',
      'carpenter Sheffield 7306',
      'home renovations Sheffield TAS',
      'Lake Barrington builder',
    ],
  },
  'area-ulverstone': {
    title: 'Builder & Carpentry Services Ulverstone Tasmania | Aubreys Building',
    description: 'Licensed residential building, home extensions, hardwood decks, pergolas, and bathroom renovations in Ulverstone and the Central Coast, Tasmania.',
    canonicalPath: '/areas-we-serve/ulverstone/',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'builder Ulverstone Tasmania',
      'home building Ulverstone',
      'bathroom renovation Ulverstone TAS',
      'carpenter Ulverstone Tasmania',
    ],
  },
  'area-port-sorell': {
    title: 'Builder & Bathroom Renovations Port Sorell Tasmania | Aubreys Building',
    description: 'Coastal-grade bathroom renovations, custom home building, extensions, hardwood decks, and pergolas in Port Sorell, Tasmania by Aubreys Building.',
    canonicalPath: '/areas-we-serve/port-sorell/',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    keywords: [
      'builder Port Sorell Tasmania',
      'bathroom renovation Port Sorell',
      'home building Port Sorell TAS',
      'carpenter Port Sorell Tasmania',
    ],
  },
  sitemap: {
    title: 'Site Directory & Project Index | Aubreys Building',
    description: 'Complete project catalog, service overview, and website directory for Aubreys Building in Sheffield, Tasmania.',
    canonicalPath: '/sitemap.html',
    dateModified: '2026-10-12',
  },
  privacy: {
    title: 'Privacy Policy | Aubreys Building',
    description: 'Privacy policy and data protection standards for client consultation requests at Aubreys Building, Tasmania.',
    canonicalPath: '/privacy-policy.html',
    dateModified: '2026-10-12',
  },
  terms: {
    title: 'Terms of Service | Aubreys Building',
    description: 'Terms of service, quotation scope, and licensed building standards for Aubreys Building in Tasmania.',
    canonicalPath: '/terms-of-service.html',
    dateModified: '2026-10-12',
  },
};

/**
 * Generates Root LocalBusiness Knowledge Graph Schema
 */
export const getLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS_INFO.name,
  legalName: BUSINESS_INFO.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  image: DEFAULT_OG_IMAGE,
  description: 'Precision building and custom carpentry in Sheffield, Tasmania. Specializing in hardwood decks, pergolas, gazebos, renovations, and home extensions.',
  telephone: BUSINESS_INFO.phoneIntl,
  email: BUSINESS_INFO.email,
  priceRange: BUSINESS_INFO.priceRange,
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS_INFO.address.locality,
    addressRegion: BUSINESS_INFO.address.region,
    postalCode: BUSINESS_INFO.address.postalCode,
    addressCountry: BUSINESS_INFO.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS_INFO.geo.latitude,
    longitude: BUSINESS_INFO.geo.longitude,
  },
  areaServed: BUSINESS_INFO.serviceAreas.map((area) => ({
    '@type': 'AdministrativeArea',
    name: area,
  })),
  founder: {
    '@type': 'Person',
    name: BUSINESS_INFO.founder,
    jobTitle: BUSINESS_INFO.role,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '17:00',
    },
  ],
  sameAs: BUSINESS_INFO.sameAs,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Building & Carpentry Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Timber Decks',
          description: 'Design and construction of premium hardwood and treated timber decks built for Tasmanian climate.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Pergolas & Gazebos',
          description: 'Onsite custom-framed treated pine pergolas and architectural decorative timber trusses.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Residential Renovations & Extensions',
          description: 'Structural framing, room additions, cavity sliders, and weatherboard exterior transformations.',
        },
      },
    ],
  },
});

/**
 * Generates Root WebSite Schema
 */
export const getWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: 'Custom Carpentry & Residential Building in Tasmania',
  publisher: {
    '@id': `${SITE_URL}/#business`,
  },
});

/**
 * Generates BreadcrumbList Schema for Case Studies
 */
export const getBreadcrumbsSchema = (pageName: string, pagePath: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Featured Builds',
      item: `${SITE_URL}/#portfolio`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: pageName,
      item: `${SITE_URL}${pagePath}`,
    },
  ],
});

/**
 * Generates BreadcrumbList + Service + FAQPage Schema for Service Pages
 * Reuses existing #business node without duplicating HomeAndConstructionBusiness.
 */
export const getServicePageSchema = ({
  serviceName,
  serviceType,
  description,
  pagePath,
  ogImage,
  faqs,
}: {
  serviceName: string;
  serviceType: string;
  description: string;
  pagePath: string;
  ogImage: string;
  faqs: Array<{ question: string; answer: string }>;
}) => [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: serviceName,
        item: `${SITE_URL}${pagePath}`,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${pagePath}#service`,
    name: serviceName,
    serviceType,
    description,
    url: `${SITE_URL}${pagePath}`,
    image: ogImage,
    provider: {
      '@id': `${SITE_URL}/#business`,
    },
    areaServed: BUSINESS_INFO.serviceAreas.map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${pagePath}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
];

/**
 * Generates BreadcrumbList + CollectionPage Schema for Areas We Serve Hub
 */
export const getAreasHubSchema = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Areas We Serve',
        item: `${SITE_URL}/areas-we-serve/`,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/areas-we-serve/#collection`,
    name: 'Areas We Serve | Aubreys Building',
    description:
      'North West Coast and Cradle Coast Tasmanian communities served by licensed builder Aubreys Building.',
    url: `${SITE_URL}/areas-we-serve/`,
    about: {
      '@id': `${SITE_URL}/#business`,
    },
  },
];

/**
 * Generates BreadcrumbList + Service + FAQPage Schema for Dedicated Location Pages
 * References the single root #business entity with accurate areaServed and zero fabricated local addresses.
 */
export const getLocationPageSchema = ({
  locationName,
  serviceName,
  description,
  pagePath,
  ogImage,
  areaServedNames,
  faqs,
}: {
  locationName: string;
  serviceName: string;
  description: string;
  pagePath: string;
  ogImage: string;
  areaServedNames: string[];
  faqs: Array<{ question: string; answer: string }>;
}) => [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Areas We Serve',
        item: `${SITE_URL}/areas-we-serve/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: locationName,
        item: `${SITE_URL}${pagePath}`,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${pagePath}#service`,
    name: serviceName,
    serviceType: 'Residential Building, Bathroom Renovations & Custom Carpentry',
    description,
    url: `${SITE_URL}${pagePath}`,
    image: ogImage,
    provider: {
      '@id': `${SITE_URL}/#business`,
    },
    areaServed: areaServedNames.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${pagePath}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
];
