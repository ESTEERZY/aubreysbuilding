import { ServiceFAQ } from './servicesData'

export interface LocationSummaryCard {
  slug: string
  name: string
  regionTag: string
  summary: string
  to: string
  image: string
  imageAlt: string
}

export const CONFIRMED_LOCATIONS: LocationSummaryCard[] = [
  {
    slug: 'devonport',
    name: 'Devonport',
    regionTag: 'Coastal Hub · North West Tasmania',
    summary:
      'Bathroom renovations, subfloor and wet-area framing, structural home extensions, and coastal-grade carpentry for established brick and timber homes across Devonport.',
    to: '/areas-we-serve/devonport/',
    image: '/images/pergola-1.jpg',
    imageAlt: 'Masonry-anchored treated pine carpentry by Aubreys Building on Tasmania’s North West Coast',
  },
  {
    slug: 'sheffield',
    name: 'Sheffield',
    regionTag: 'Home Base (7306) · Kentish & Lake Barrington',
    summary:
      'Our home workshop base in Sheffield (7306)—delivering floorplan renovations, laundry and WC cavity sliders, Tasmanian Oak weatherboards, onsite timber-truss gazebos, and alpine-grade Jarrah decks.',
    to: '/areas-we-serve/sheffield/',
    image: '/images/back-entrance-1.jpg',
    imageAlt: 'Sheffield living area, laundry, WC and onsite timber-truss gazebo renovation by Aubreys Building',
  },
  {
    slug: 'latrobe',
    name: 'Latrobe',
    regionTag: 'Mersey Valley · North West Tasmania',
    summary:
      'Structural home renovations, bathroom framing and trade coordination, weatherboard updates, and custom outdoor carpentry for Latrobe homeowners.',
    to: '/areas-we-serve/latrobe/',
    image: '/images/back-entrance-1.jpg',
    imageAlt: 'Residential weatherboard and cavity slider renovation by Aubreys Building near Latrobe',
  },
  {
    slug: 'ulverstone',
    name: 'Ulverstone',
    regionTag: 'Coastal North West Tasmania',
    summary:
      'Coastal-durable residential building, home extensions, brick-anchored pergolas, hardwood decking with 316 stainless hardware, and bathroom renovations across Ulverstone.',
    to: '/areas-we-serve/ulverstone/',
    image: '/images/lake-barrington-1.jpg',
    imageAlt: 'Select Grade Jarrah hardwood decking and timber balustrade craftsmanship by Aubreys Building',
  },
  {
    slug: 'port-sorell',
    name: 'Port Sorell',
    regionTag: 'Rubicon Coast · North West Tasmania',
    summary:
      'Coastal-resilient bathroom renovations, custom home extensions, treated substructures, Jarrah decks, and outdoor living structures built for Port Sorell’s salt-air environment.',
    to: '/areas-we-serve/port-sorell/',
    image: '/images/gazebo-insta.jpg',
    imageAlt: 'Custom coastal-ready outdoor gazebo and hardwood timber deck built by Aubreys Building',
  },
]

export const DEVONPORT_FAQS: ServiceFAQ[] = [
  {
    question: 'Does Aubreys Building carry out bathroom renovations in Devonport?',
    answer:
      'Yes. Devonport is one of our primary service areas. Licensed builder Jacob Aubrey Ray Steers handles structural framing, subfloor repairs, cavity sliders, and carpentry finishes onsite while coordinating trusted local plumbers, electricians, waterproofers, and tilers.',
  },
  {
    question: 'What issues do older Devonport homes commonly have during renovations?',
    answer:
      'Established brick and timber residences across Devonport often have older wet-area subfloors, out-of-plumb stud walls, or deteriorated timber framing around showers and external doors. We inspect and level the structural base before new linings, waterproofing, or cladding go on.',
  },
  {
    question: 'How do you protect outdoor carpentry from Devonport’s coastal air?',
    answer:
      'For exposed coastal decks, pergolas, and exterior framing, we specify appropriate treated substructures (such as F7 treated pine or H3/H4 hazard-class framing), durable Australian hardwoods like Jarrah, and Grade 316 marine stainless steel fasteners to resist coastal corrosion.',
  },
  {
    question: 'Do I need council permits for a bathroom renovation or extension in Devonport?',
    answer:
      'Straightforward fixture replacements often differ from structural wall alterations, plumbing relocations, or home extensions, which typically require Tasmanian building or plumbing approvals. During an onsite inspection in Devonport, we review your scope and advise when draftsmen or council permits apply.',
  },
  {
    question: 'Can I deal directly with the builder for a Devonport project quote?',
    answer:
      'Yes. Jacob personally reviews every enquiry within one business day, inspects your Devonport property onsite, and provides a clear written quote before any contract is signed.',
  },
]

export const SHEFFIELD_FAQS: ServiceFAQ[] = [
  {
    question: 'Is Aubreys Building based locally in Sheffield, Tasmania?',
    answer:
      'Yes. Aubreys Building is based right in Sheffield (7306) and founded by licensed builder and master carpenter Jacob Aubrey Ray Steers. We build across Sheffield, Lake Barrington, and the wider North West Coast.',
  },
  {
    question: 'Have you completed residential renovations in Sheffield?',
    answer:
      'Yes. Our Sheffield rear-entrance renovation converted an unused entry into a full living zone with a new lounge, modern laundry, and powder room/WC accessed via heavy-duty cavity sliders, updated with Tasmanian Oak weatherboards and an onsite decorative timber-truss gazebo.',
  },
  {
    question: 'What materials suit Sheffield and Lake Barrington’s colder winter climate?',
    answer:
      'Sheffield and Lake Barrington experience frost, heavy seasonal moisture, and alpine wind gusts. We pair F7 treated substructures and H3/H4 external framing with Select Grade Jarrah decking, Tasmanian Oak weatherboards, and Grade 316 marine stainless steel fasteners.',
  },
  {
    question: 'Do you take on bathroom renovations as well as decks and extensions in Sheffield?',
    answer:
      'Yes. In addition to custom decks, pergolas, gazebos, and extensions, we carry out structural bathroom and wet-area renovations—handling subfloor remediation, wall framing, cavity sliders, and coordinated plumbing, electrical, waterproofing, and tiling.',
  },
  {
    question: 'How do I book a site inspection in Sheffield or Lake Barrington?',
    answer:
      'Call Jacob directly on 0476 119 012 or submit your project details via our enquiry form. Every request receives a direct review within one business day.',
  },
]

export const LATROBE_FAQS: ServiceFAQ[] = [
  {
    question: 'Does Aubreys Building service Latrobe for bathroom renovations and home building?',
    answer:
      'Yes. Latrobe is one of our core North West Tasmanian service areas, alongside nearby Sheffield and Devonport. We take on bathroom renovations, floorplan reconfigurations, home extensions, decks, and pergolas across Latrobe.',
  },
  {
    question: 'Can you help reconfigure cramped rooms in older Latrobe homes?',
    answer:
      'Yes. Many older homes benefit from smarter internal layout work rather than unnecessary floor-area sprawl. By reframing non-load-bearing or structural openings and installing heavy-duty cavity sliders—as demonstrated in our Sheffield laundry and WC renovation—we help reclaim usable space.',
  },
  {
    question: 'Do you coordinate licensed plumbers and electricians for Latrobe projects?',
    answer:
      'Yes. While Jacob and our carpentry team execute all structural framing, subfloor repairs, and timber finishes onsite, we coordinate trusted local plumbers, electricians, waterproofers, tilers, and draftsmen when multi-trade delivery is required.',
  },
  {
    question: 'What is the quoting process for a build or renovation in Latrobe?',
    answer:
      'Every formal quote follows an onsite visit at your Latrobe home so we can inspect subfloors, masonry, framing access, and drainage paths firsthand. Verbal guides are indicative only until we issue a detailed written scope and contract.',
  },
]

export const ULVERSTONE_FAQS: ServiceFAQ[] = [
  {
    question: 'Does Aubreys Building take on building and renovation projects in Ulverstone?',
    answer:
      'Yes. Ulverstone is part of our confirmed North West Coast and Cradle Coast service footprint. We travel from our Sheffield base across Devonport, Ulverstone, and surrounding coastal communities for residential carpentry, renovations, extensions, and outdoor builds.',
  },
  {
    question: 'Can you replace an aging pergola or build a deck on an Ulverstone brick home?',
    answer:
      'Yes. Our North West Coast pergola replacement project showcases how we remove deteriorated timber framing and anchor clean H3/H4 treated pine posts and rafters securely into classic red brick masonry using heavy chemical anchors, or build coastal-grade hardwood decks with 316 stainless steel fasteners.',
  },
  {
    question: 'Do you renovate bathrooms and wet areas in Ulverstone homes?',
    answer:
      'Yes. We bring the same square, level, and plumb carpentry standard to bathroom renovations—checking joists and subfloor stability, framing straight walls and cavity sliders, and coordinating licensed wet-area trades.',
  },
  {
    question: 'How early should I contact Aubreys Building before starting an Ulverstone build?',
    answer:
      'Reach out during early planning so Jacob can inspect the site, advise whether draftsmen or Tasmanian council building/plumbing permits are needed, and schedule trades smoothly.',
  },
]

export const PORT_SORELL_FAQS: ServiceFAQ[] = [
  {
    question: 'Does Aubreys Building work in Port Sorell and nearby Rubicon coastal areas?',
    answer:
      'Yes. We travel from our Sheffield workshop across Latrobe and Devonport to service Port Sorell and neighbouring coastal localities including Shearwater, Hawley Beach, Wesley Vale, and Sassafras for bathroom renovations, extensions, decks, pergolas, and custom carpentry.',
  },
  {
    question: 'What material choices matter most for building and decking in Port Sorell?',
    answer:
      'Because Port Sorell sits directly on the Rubicon Estuary and Bass Strait coast, salt spray and sea breezes accelerate corrosion on standard fixings. We specify Grade 316 marine stainless steel fasteners, durable treated substructures (such as F7 and H3/H4 framing), and resilient Australian hardwoods like Jarrah.',
  },
  {
    question: 'Do you renovate bathrooms and ensuites in Port Sorell homes?',
    answer:
      'Yes. Whether updating a coastal holiday home or a permanent family residence in Port Sorell, we inspect subfloor framing and floor levels, reframe walls or cavity sliders square, level, and plumb, and coordinate trusted local plumbers, electricians, waterproofers, and tilers.',
  },
  {
    question: 'Can you help with extensions or adding outdoor entertaining areas in Port Sorell?',
    answer:
      'Yes. We deliver home extensions, weatherboard cladding updates, covered timber-truss gazebos, pergolas, and custom hardwood decks tailored to coastal exposure and wind loads.',
  },
  {
    question: 'How do I arrange a site visit and quote in Port Sorell?',
    answer:
      'Submit an enquiry through our form or call Jacob directly on 0476 119 012. Every request is reviewed within one business day, followed by an onsite inspection before issuing a written quote.',
  },
]
