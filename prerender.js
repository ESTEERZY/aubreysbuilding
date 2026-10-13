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
    title: 'Aubreys Building | Custom Carpentry & Precision Building Tasmania',
    description: 'Aubreys Building — licensed builder & precision carpentry team based in Sheffield, Tasmania. Specializing in custom hardwood decks, pergolas, renovations, and home extensions.',
    ogImage: `${SITE_URL}/images/lake-barrington-1.jpg`,
    semanticContent: `
      <h1>Aubreys Building | Custom Carpentry & Precision Building Tasmania</h1>
      <p>Licensed Builder & Master Carpenter Jacob Aubrey Ray Steers. Based in Sheffield, Tasmania.</p>
      <p>Specializing in custom hardwood timber decks, treated pine pergolas, onsite timber gazebos, and residential renovations across Sheffield, Lake Barrington, Devonport, Latrobe, and North West Coast Tasmania.</p>
      <p>Phone: 0476 119 012 | Email: jacob@aubreysbuilding.com.au</p>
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
    const schemaTag = `\n    <script type="application/ld+json">\n    ${JSON.stringify(route.schema, null, 2)}\n    </script>\n  `;
    html = html.replace('</head>', `${schemaTag}</head>`);
  }

  // 6. Update Noscript Fallback Content
  if (route.semanticContent) {
    const noscriptContent = `\n    <noscript>\n      <div style="padding: 40px; font-family: sans-serif; background: #121212; color: #fff;">\n        ${route.semanticContent}\n      </div>\n    </noscript>`;
    html = html.replace(/<noscript>.*?<\/noscript>/s, noscriptContent);
  }

  const outputPath = path.join(DIST_DIR, route.filename);
  fs.writeFileSync(outputPath, html, 'utf-8');
  console.log(`[prerender] Rendered static HTML: ${route.filename}`);
}

console.log(`[prerender] Successfully generated ${routes.length} pre-rendered static HTML routes in dist/!`);
