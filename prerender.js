import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.resolve(__dirname, 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error('[prerender] dist/index.html not found! Run "vite build" first.');
  process.exit(1);
}

const template = fs.readFileSync(TEMPLATE_PATH, 'utf-8');

const SITE_URL = 'https://aubreysbuilding.com.au';

const routes = [
  {
    path: '/',
    filename: 'index.html',
    title: 'Builders Devonport | Bathroom Renovations & New Homes | Aubreys Building',
    description: 'Licensed builders in Devonport and North West Tasmania. Specialising in bathroom renovations, custom new home builds, extensions, decks, and precision carpentry.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    semanticContent: `
      <h1>Builders &amp; Bathroom Renovations Devonport | Aubreys Building</h1>
      <p>Licensed Builder &amp; Master Carpenter Jacob Aubrey Ray Steers. Based in Sheffield, Tasmania.</p>
      <p>Specialising in bathroom renovations, custom new home builds, extensions, hardwood timber decks, treated pine pergolas, and onsite gazebos across Devonport, Sheffield, Lake Barrington, Latrobe, Ulverstone, Port Sorell, and North West Coast Tasmania.</p>
      <ul>
        <li><a href="/bathroom-renovations/">Bathroom Renovations Devonport &amp; North West Tasmania</a></li>
        <li><a href="/home-building/">New Home Builders Devonport &amp; Residential Extensions</a></li>
        <li><a href="/areas-we-serve/">Areas We Serve (Devonport, Latrobe, Sheffield, Ulverstone, Port Sorell)</a></li>
        <li><a href="/back-entrance-renovation.html">Living Area &amp; Gazebo Renovation in Sheffield</a></li>
        <li><a href="/lake-barrington-deck.html">Jarrah Deck Overlooking Lake Barrington</a></li>
        <li><a href="/pergola-replacement.html">Pergola Makeover on North West Coast</a></li>
      </ul>
      <p>Phone: 0476 119 012 | Email: jacob@aubreysbuilding.com.au</p>
    `,
  },
  {
    path: '/bathroom-renovations/',
    filename: 'bathroom-renovations/index.html',
    title: 'Bathroom Renovations Devonport | Licensed Bathroom Builders | Aubreys Building',
    description: 'Bathroom renovations in Devonport and North West Tasmania by licensed builder Aubreys Building. Subfloor checks, framing, cavity sliders, and coordinated wet-area trades.',
    ogImage: `${SITE_URL}/images/bathroom-renovation-before-after.webp`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Bathroom Renovations Devonport', item: `${SITE_URL}/bathroom-renovations/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/bathroom-renovations/#service`,
        name: 'Bathroom Renovations Devonport',
        serviceType: 'Bathroom Renovation & Wet-Area Building',
        description: 'Licensed bathroom renovations in Devonport and across North West Tasmania, covering subfloor repairs, structural wall framing, cavity sliders, layout changes, and coordinated plumbing, electrical, waterproofing, and tiling.',
        url: `${SITE_URL}/bathroom-renovations/`,
        image: `${SITE_URL}/images/bathroom-renovation-before-after.webp`,
        provider: {
          '@id': `${SITE_URL}/#business`,
        },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Devonport' },
          { '@type': 'AdministrativeArea', name: 'Sheffield' },
          { '@type': 'AdministrativeArea', name: 'Latrobe' },
          { '@type': 'AdministrativeArea', name: 'Ulverstone' },
          { '@type': 'AdministrativeArea', name: 'Port Sorell' },
          { '@type': 'AdministrativeArea', name: 'Burnie' },
          { '@type': 'AdministrativeArea', name: 'North West Coast Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>Bathroom Renovations Devonport &amp; North West Tasmania</h1>
      <p>Licensed bathroom renovator Jacob Aubrey Ray Steers &mdash; Aubreys Building. Delivering square, level, and plumb bathroom renovations across Devonport, Sheffield, Latrobe, and North West Coast Tasmania.</p>
      <p>Services include subfloor and joist inspections, structural framing, cavity slider installations, layout reconfigurations, and coordinated delivery with licensed plumbers, electricians, waterproofers, and tilers.</p>
      <p><a href="/">Home</a> | <a href="/home-building/">New Home Builders Devonport</a> | <a href="/back-entrance-renovation.html">Sheffield Living &amp; Wet-Area Extension</a></p>
      <p>Phone: 0476 119 012 | Email: jacob@aubreysbuilding.com.au</p>
    `,
  },
  {
    path: '/home-building/',
    filename: 'home-building/index.html',
    title: 'New Home Builders Devonport | Custom Homes & Extensions | Aubreys Building',
    description: 'New home builders in Devonport and North West Tasmania. Custom residential builds, structural extensions, and precision carpentry by Jacob Aubrey Ray Steers.',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'New Home Builders Devonport', item: `${SITE_URL}/home-building/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/home-building/#service`,
        name: 'New Home Builders Devonport',
        serviceType: 'New Home Building & Residential Extensions',
        description: 'Custom residential home building, structural extensions, floorplan reconfigurations, weatherboard cladding, and architectural timber structures across Devonport, Sheffield, Lake Barrington, and North West Coast Tasmania.',
        url: `${SITE_URL}/home-building/`,
        image: `${SITE_URL}/images/back-entrance-1.jpg`,
        provider: {
          '@id': `${SITE_URL}/#business`,
        },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Devonport' },
          { '@type': 'AdministrativeArea', name: 'Sheffield' },
          { '@type': 'AdministrativeArea', name: 'Lake Barrington' },
          { '@type': 'AdministrativeArea', name: 'Latrobe' },
          { '@type': 'AdministrativeArea', name: 'Ulverstone' },
          { '@type': 'AdministrativeArea', name: 'Port Sorell' },
          { '@type': 'AdministrativeArea', name: 'Burnie' },
          { '@type': 'AdministrativeArea', name: 'North West Coast Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>New Home Builders Devonport &amp; Residential Extensions</h1>
      <p>Work directly with licensed builder and master carpenter Jacob Aubrey Ray Steers from Plan to Start to Finish.</p>
      <p>Custom homes, structural extensions, floorplan reconfigurations, Tasmanian Oak weatherboard cladding, hardwood decks, and onsite timber-truss outdoor living structures built for Tasmanian conditions.</p>
      <p><a href="/">Home</a> | <a href="/bathroom-renovations/">Bathroom Renovations Devonport</a> | <a href="/back-entrance-renovation.html">Sheffield Renovation Case Study</a> | <a href="/lake-barrington-deck.html">Lake Barrington Jarrah Deck</a></p>
      <p>Phone: 0476 119 012 | Email: jacob@aubreysbuilding.com.au</p>
    `,
  },
  {
    path: '/areas-we-serve/',
    filename: 'areas-we-serve/index.html',
    title: 'Areas We Serve | North West Coast & Cradle Coast Tasmania | Aubreys Building',
    description: 'Licensed builder and master carpenter servicing Sheffield, Devonport, Latrobe, Ulverstone, Lake Barrington, Burnie, and North West Coast Tasmania.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas-we-serve/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/areas-we-serve/#collection`,
        name: 'Areas We Serve | Aubreys Building',
        description: 'North West Coast and Cradle Coast Tasmanian communities served by licensed builder Aubreys Building.',
        url: `${SITE_URL}/areas-we-serve/`,
        about: { '@id': `${SITE_URL}/#business` },
      },
    ],
    semanticContent: `
      <h1>Areas We Serve Across North West Tasmania</h1>
      <p>Based in Sheffield (7306), licensed builder Jacob Aubrey Ray Steers serves Devonport, Latrobe, Sheffield, Ulverstone, Lake Barrington, Burnie, and the Cradle Coast.</p>
      <ul>
        <li><a href="/areas-we-serve/devonport/">Devonport Builder &amp; Bathroom Renovations</a></li>
        <li><a href="/areas-we-serve/latrobe/">Latrobe Builder &amp; Renovations</a></li>
        <li><a href="/areas-we-serve/sheffield/">Sheffield Builder &amp; Carpentry (7306)</a></li>
        <li><a href="/areas-we-serve/ulverstone/">Ulverstone Builder &amp; Carpentry</a></li>
        <li><a href="/areas-we-serve/port-sorell/">Port Sorell Builder &amp; Renovations</a></li>
      </ul>
      <p><a href="/">Home</a> | <a href="/bathroom-renovations/">Bathroom Renovations</a> | <a href="/home-building/">Home Building</a></p>
    `,
  },
  {
    path: '/areas-we-serve/devonport/',
    filename: 'areas-we-serve/devonport/index.html',
    title: 'Builder & Bathroom Renovations Devonport Tasmania | Aubreys Building',
    description: 'Licensed bathroom renovations, custom home building, extensions, and structural carpentry in Devonport, Tasmania by Aubreys Building.',
    ogImage: `${SITE_URL}/images/pergola-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas-we-serve/` },
          { '@type': 'ListItem', position: 3, name: 'Devonport', item: `${SITE_URL}/areas-we-serve/devonport/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/areas-we-serve/devonport/#service`,
        name: 'Builder & Bathroom Renovations Devonport',
        serviceType: 'Residential Building, Bathroom Renovations & Custom Carpentry',
        description: 'Licensed bathroom renovations, custom home building, extensions, and structural carpentry in Devonport, Tasmania.',
        url: `${SITE_URL}/areas-we-serve/devonport/`,
        image: `${SITE_URL}/images/pergola-1.jpg`,
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Devonport' },
          { '@type': 'AdministrativeArea', name: 'North West Coast Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>Licensed Builder &amp; Bathroom Renovations in Devonport</h1>
      <p>Coastal-resilient bathroom renovations, structural home extensions, brick-anchored pergolas, and custom carpentry across Devonport, Tasmania.</p>
      <p><a href="/">Home</a> | <a href="/areas-we-serve/">Areas We Serve</a> | <a href="/bathroom-renovations/">Bathroom Renovations Devonport</a> | <a href="/home-building/">Home Building</a></p>
    `,
  },
  {
    path: '/areas-we-serve/latrobe/',
    filename: 'areas-we-serve/latrobe/index.html',
    title: 'Builder & Bathroom Renovations Latrobe Tasmania | Aubreys Building',
    description: 'Custom residential carpentry, home extensions, structural renovations, and bathroom renovations in Latrobe, Tasmania by Aubreys Building.',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas-we-serve/` },
          { '@type': 'ListItem', position: 3, name: 'Latrobe', item: `${SITE_URL}/areas-we-serve/latrobe/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/areas-we-serve/latrobe/#service`,
        name: 'Builder & Bathroom Renovations Latrobe Tasmania',
        serviceType: 'Residential Building, Bathroom Renovations & Custom Carpentry',
        description: 'Custom residential carpentry, home extensions, structural renovations, and bathroom renovations in Latrobe, Tasmania.',
        url: `${SITE_URL}/areas-we-serve/latrobe/`,
        image: `${SITE_URL}/images/back-entrance-1.jpg`,
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Latrobe' },
          { '@type': 'AdministrativeArea', name: 'North West Coast Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>Licensed Builder &amp; Renovations in Latrobe, Tasmania</h1>
      <p>Structural home renovations, wet-area subfloor remediation, cavity sliders, and custom carpentry for Latrobe homeowners.</p>
      <p><a href="/">Home</a> | <a href="/areas-we-serve/">Areas We Serve</a> | <a href="/bathroom-renovations/">Bathroom Renovations</a> | <a href="/home-building/">Home Building</a></p>
    `,
  },
  {
    path: '/areas-we-serve/sheffield/',
    filename: 'areas-we-serve/sheffield/index.html',
    title: 'Builder & Carpentry Services Sheffield Tasmania (7306) | Aubreys Building',
    description: 'Based in Sheffield, TAS 7306. Custom home extensions, timber-truss gazebos, hardwood decks, and bathroom renovations by licensed builder Jacob Aubrey Ray Steers.',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas-we-serve/` },
          { '@type': 'ListItem', position: 3, name: 'Sheffield', item: `${SITE_URL}/areas-we-serve/sheffield/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/areas-we-serve/sheffield/#service`,
        name: 'Builder & Carpentry Services Sheffield Tasmania',
        serviceType: 'Residential Building, Bathroom Renovations & Custom Carpentry',
        description: 'Home renovations, bathroom upgrades, timber-truss gazebos, and Jarrah decks in Sheffield and Lake Barrington, Tasmania.',
        url: `${SITE_URL}/areas-we-serve/sheffield/`,
        image: `${SITE_URL}/images/back-entrance-1.jpg`,
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Sheffield' },
          { '@type': 'AdministrativeArea', name: 'Lake Barrington' },
          { '@type': 'AdministrativeArea', name: 'Kentish Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>Local Builder, Renovations &amp; Carpentry in Sheffield, Tasmania</h1>
      <p>Based in Sheffield (7306), delivering floorplan renovations, laundry and WC cavity sliders, Tasmanian Oak weatherboards, onsite timber-truss gazebos, and alpine-grade Jarrah decks.</p>
      <p><a href="/">Home</a> | <a href="/areas-we-serve/">Areas We Serve</a> | <a href="/back-entrance-renovation.html">Sheffield Renovation Case Study</a> | <a href="/lake-barrington-deck.html">Lake Barrington Deck</a></p>
    `,
  },
  {
    path: '/areas-we-serve/ulverstone/',
    filename: 'areas-we-serve/ulverstone/index.html',
    title: 'Builder & Carpentry Services Ulverstone Tasmania | Aubreys Building',
    description: 'Licensed residential building, home extensions, hardwood decks, pergolas, and bathroom renovations in Ulverstone and the Central Coast, Tasmania.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas-we-serve/` },
          { '@type': 'ListItem', position: 3, name: 'Ulverstone', item: `${SITE_URL}/areas-we-serve/ulverstone/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/areas-we-serve/ulverstone/#service`,
        name: 'Builder & Carpentry Services Ulverstone Tasmania',
        serviceType: 'Residential Building, Bathroom Renovations & Custom Carpentry',
        description: 'Coastal-durable residential building, home extensions, brick-anchored pergolas, hardwood decking, and bathroom renovations in Ulverstone, Tasmania.',
        url: `${SITE_URL}/areas-we-serve/ulverstone/`,
        image: `${SITE_URL}/images/lake-barrington-1.jpg`,
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Ulverstone' },
          { '@type': 'AdministrativeArea', name: 'Central Coast Tasmania' },
          { '@type': 'AdministrativeArea', name: 'North West Coast Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>Licensed Builder, Renovations &amp; Carpentry in Ulverstone</h1>
      <p>Coastal-resilient home building, brick-anchored pergolas, Jarrah decks, and structurally sound bathroom renovations across Ulverstone, Tasmania.</p>
      <p><a href="/">Home</a> | <a href="/areas-we-serve/">Areas We Serve</a> | <a href="/bathroom-renovations/">Bathroom Renovations</a> | <a href="/home-building/">Home Building</a></p>
    `,
  },
  {
    path: '/areas-we-serve/port-sorell/',
    filename: 'areas-we-serve/port-sorell/index.html',
    title: 'Builder & Bathroom Renovations Port Sorell Tasmania | Aubreys Building',
    description: 'Coastal-grade bathroom renovations, custom home building, extensions, hardwood decks, and pergolas in Port Sorell, Tasmania by Aubreys Building.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Areas We Serve', item: `${SITE_URL}/areas-we-serve/` },
          { '@type': 'ListItem', position: 3, name: 'Port Sorell', item: `${SITE_URL}/areas-we-serve/port-sorell/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/areas-we-serve/port-sorell/#service`,
        name: 'Builder & Bathroom Renovations Port Sorell Tasmania',
        serviceType: 'Residential Building, Bathroom Renovations & Custom Carpentry',
        description: 'Coastal-grade bathroom renovations, custom home building, extensions, hardwood decks, and pergolas in Port Sorell, Tasmania.',
        url: `${SITE_URL}/areas-we-serve/port-sorell/`,
        image: `${SITE_URL}/images/lake-barrington-1.jpg`,
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Port Sorell' },
          { '@type': 'AdministrativeArea', name: 'North West Coast Tasmania' },
        ],
      },
    ],
    semanticContent: `
      <h1>Licensed Builder, Renovations &amp; Carpentry in Port Sorell</h1>
      <p>Coastal-resilient bathroom renovations, custom home building, extensions, treated substructures, and hardwood decks in Port Sorell, Tasmania.</p>
      <p><a href="/">Home</a> | <a href="/areas-we-serve/">Areas We Serve</a> | <a href="/bathroom-renovations/">Bathroom Renovations</a> | <a href="/home-building/">Home Building</a></p>
    `,
  },
  {
    path: '/lake-barrington-deck.html',
    filename: 'lake-barrington-deck.html',
    title: 'Jarrah Deck Overlooking Lake Barrington | Aubreys Building',
    description: 'Case study: Custom hardwood Jarrah timber deck and matching balustrade built overlooking Lake Barrington, Tasmania by licensed builder Jacob Aubrey Ray Steers.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Featured Builds', item: `${SITE_URL}/#portfolio` },
          { '@type': 'ListItem', position: 3, name: 'Jarrah Deck Lake Barrington', item: `${SITE_URL}/lake-barrington-deck.html` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${SITE_URL}/lake-barrington-deck.html#project`,
        name: 'Jarrah Deck Lake Barrington',
        headline: 'Jarrah Deck Overlooking Lake Barrington, Tasmania',
        description: 'Large-scale hardwood timber deck and balustrade engineered to handle alpine wind loads and Tasmanian seasonal moisture overlooking Lake Barrington.',
        image: `${SITE_URL}/images/lake-barrington-1.jpg`,
        author: {
          '@type': 'Person',
          name: 'Jacob Aubrey Ray Steers',
          jobTitle: 'Licensed Builder & Master Carpenter',
        },
        creator: {
          '@type': 'Organization',
          name: 'Aubreys Building',
          '@id': `${SITE_URL}/#business`,
        },
        locationCreated: {
          '@type': 'Place',
          name: 'Lake Barrington, Tasmania',
        },
      },
    ],
    semanticContent: `
      <h1>Jarrah Deck Overlooking Lake Barrington, Tasmania</h1>
      <p>Lead Builder: Jacob Aubrey Ray Steers | Aubreys Building</p>
      <p>A large-scale outdoor entertainment deck built from select grade Jarrah hardwood with custom matching balustrade, engineered for alpine conditions overlooking Lake Barrington.</p>
      <p>Key Specs: Select Grade Jarrah Hardwood, F7 Treated Substructure, Grade 316 Marine Stainless Steel Fasteners.</p>
    `,
  },
  {
    path: '/back-entrance-renovation.html',
    filename: 'back-entrance-renovation.html',
    title: 'Living Area & Gazebo Renovation in Sheffield | Aubreys Building',
    description: 'Case study: Rear entrance transformation featuring new lounge, laundry, WC, cavity slider framing, and onsite timber-truss gazebo in Sheffield, Tasmania.',
    ogImage: `${SITE_URL}/images/back-entrance-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Featured Builds', item: `${SITE_URL}/#portfolio` },
          { '@type': 'ListItem', position: 3, name: 'Living & Gazebo Renovation', item: `${SITE_URL}/back-entrance-renovation.html` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${SITE_URL}/back-entrance-renovation.html#project`,
        name: 'Living Area & Gazebo Renovation in Sheffield',
        headline: 'Rear Entrance Transformation to Living & Entertainment Area in Sheffield, Tasmania',
        description: 'Complete transformation of a rear entrance into a living zone with lounge, laundry, powder room, cavity sliders, and onsite timber-framed gazebo.',
        image: `${SITE_URL}/images/back-entrance-1.jpg`,
        author: {
          '@type': 'Person',
          name: 'Jacob Aubrey Ray Steers',
          jobTitle: 'Licensed Builder & Master Carpenter',
        },
        creator: {
          '@type': 'Organization',
          name: 'Aubreys Building',
          '@id': `${SITE_URL}/#business`,
        },
        locationCreated: {
          '@type': 'Place',
          name: 'Sheffield, Tasmania',
        },
      },
    ],
    semanticContent: `
      <h1>Renovation To Living & Entertainment Area - Sheffield, Tasmania</h1>
      <p>Lead Builder: Jacob Aubrey Ray Steers | Aubreys Building</p>
      <p>Transformation of a dead back entrance into a modern living zone with lounge, laundry, powder room via cavity sliders, plus an onsite timber-truss gazebo with Tasmanian Oak weatherboards.</p>
    `,
  },
  {
    path: '/pergola-replacement.html',
    filename: 'pergola-replacement.html',
    title: 'Pergola Makeover on North West Coast | Aubreys Building',
    description: 'Case study: Clean treated pine rafter pergola replacement anchored to classic brick residence on Tasmania’s North West Coast.',
    ogImage: `${SITE_URL}/images/pergola-1.jpg`,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Featured Builds', item: `${SITE_URL}/#portfolio` },
          { '@type': 'ListItem', position: 3, name: 'Pergola Makeover', item: `${SITE_URL}/pergola-replacement.html` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${SITE_URL}/pergola-replacement.html#project`,
        name: 'Pergola Makeover on North West Coast',
        headline: 'Treated Pine Pergola Replacement on Tasmania’s North West Coast',
        description: 'Complete removal of deteriorated structure and installation of a clean, sturdy treated pine pergola frame anchored to solid brick masonry.',
        image: `${SITE_URL}/images/pergola-1.jpg`,
        author: {
          '@type': 'Person',
          name: 'Jacob Aubrey Ray Steers',
          jobTitle: 'Licensed Builder & Master Carpenter',
        },
        creator: {
          '@type': 'Organization',
          name: 'Aubreys Building',
          '@id': `${SITE_URL}/#business`,
        },
        locationCreated: {
          '@type': 'Place',
          name: 'North West Coast, Tasmania',
        },
      },
    ],
    semanticContent: `
      <h1>Pergola Makeover - North West Coast, Tasmania</h1>
      <p>Lead Builder: Jacob Aubrey Ray Steers | Aubreys Building</p>
      <p>Replacement of an aging pergola with clean, durable H3/H4 treated pine rafters anchored into solid masonry.</p>
    `,
  },
  {
    path: '/sitemap.html',
    filename: 'sitemap.html',
    title: 'Site Directory & Project Index | Aubreys Building',
    description: 'Complete project catalog, service overview, and website directory for Aubreys Building in Sheffield, Tasmania.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    semanticContent: `
      <h1>Site Directory - Aubreys Building</h1>
      <p>Navigation to all builds, legal documentation, and company profile for Aubreys Building, Sheffield, Tasmania.</p>
    `,
  },
  {
    path: '/privacy-policy.html',
    filename: 'privacy-policy.html',
    title: 'Privacy Policy | Aubreys Building',
    description: 'Privacy policy and client data protection practices for consultation requests at Aubreys Building, Tasmania.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    semanticContent: `
      <h1>Privacy Policy - Aubreys Building</h1>
      <p>Information on how personal client information is collected, stored, and protected for building quotes and consultations.</p>
    `,
  },
  {
    path: '/terms-of-service.html',
    filename: 'terms-of-service.html',
    title: 'Terms of Service | Aubreys Building',
    description: 'Terms of service, building quote scopes, and licensed contract standards for Aubreys Building in Tasmania.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    semanticContent: `
      <h1>Terms of Service - Aubreys Building</h1>
      <p>Licensed building and carpentry service agreements under Tasmanian building laws and standards.</p>
    `,
  },
];

console.log('[prerender] Starting pre-rendering of static HTML files for SEO, AEO & GEO...');

for (const route of routes) {
  let html = template;

  // 1. Update Title
  html = html.replace(/<title>.*?<\/title>/s, `<title>${route.title}</title>`);

  // 2. Update Meta Description
  html = html.replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${route.description}" />`);

  // 3. Update Canonical Tag
  const canonicalUrl = `${SITE_URL}${route.path}`;
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`);
  }

  // 4. Update Open Graph & Twitter Cards
  html = html.replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${route.title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${route.description}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:image" content=".*?" \/>/s, `<meta property="og:image" content="${route.ogImage}" />`);

  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${route.title}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${route.description}" />`);
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/s, `<meta name="twitter:image" content="${route.ogImage}" />`);

  // 5. Inject Route Schema if present
  if (route.schema) {
    const schemaTag = `\n    <script id="dynamic-page-schema" type="application/ld+json">\n    ${JSON.stringify(route.schema, null, 2)}\n    </script>\n  `;
    html = html.replace('</head>', `${schemaTag}</head>`);
  }

  // 6. Update Noscript Fallback Content
  if (route.semanticContent) {
    const noscriptContent = `\n    <noscript>\n      <div style="padding: 40px; font-family: sans-serif; background: #121212; color: #fff;">\n        ${route.semanticContent}\n      </div>\n    </noscript>`;
    html = html.replace(/<noscript>.*?<\/noscript>/s, noscriptContent);
  }

  const outputPath = path.join(DIST_DIR, route.filename);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf-8');
  console.log(`[prerender] Rendered static HTML: ${route.filename}`);
}

console.log(`[prerender] Successfully generated ${routes.length} pre-rendered static HTML routes in dist/!`);
