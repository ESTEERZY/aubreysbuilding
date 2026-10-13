export interface ProjectMetric {
  label: string;
  value: string;
}

export interface GalleryItem {
  type: 'Structural Details' | 'Interior Framing' | 'Final Finishes';
  image: string;
  description: string;
}

export interface CaseStudyData {
  id: string;
  title: string;
  location: string;
  scope: string;
  heroImage: string;
  overview: string;
  datePublished?: string;
  dateModified?: string;
  metrics: ProjectMetric[];
  gallery: GalleryItem[];
}

export const projectsData: CaseStudyData[] = [
  {
    id: 'back-entrance-renovation',
    title: 'Renovation To Living & Entertainment Area.',
    location: 'Sheffield, Tasmania',
    scope: 'Residential Renovation & Gazebo Extension',
    heroImage: '/images/back-entrance-1.jpg',
    datePublished: '2024-06-20',
    dateModified: '2026-10-12',
    overview: 'A complete transformation of a dead back entrance into a functional, beautiful living zone in Sheffield, Tasmania. The project introduces a new lounge area, a modern laundry, and a powder room/WC accessed via seamless cavity sliders. Outside, a custom timber-framed gazebo with a decorative truss was built entirely onsite, topped with a Colorbond roof and translucent panels. The facade was updated, replacing custom orb with rustic Tasmanian Oak weatherboard siding ready for paint. Custom matt black intersection steel plates complete the joint aesthetics.',
    metrics: [
      { label: 'Year Completed', value: '2024 (In Progress)' },
      { label: 'Structural System', value: 'Timber Truss Gazebo & Cavity Slider Framing' },
      { label: 'Cladding & Roof', value: 'Tasmanian Oak Weatherboard & Colorbond Trim' },
      { label: 'Hardware', value: 'Heavy-Duty Ball-Bearing Cavity Sliders & Steel Truss Plates' },
      { label: 'Location', value: 'Sheffield, Tasmania' },
      { label: 'Lead Builder', value: 'Jacob Aubrey Ray Steers' },
      { label: 'Company', value: 'Aubreys Building' }
    ],
    gallery: [
      {
        type: 'Structural Details',
        image: '/images/blueprint-base.png',
        description: 'Structural layout detailing the cavity slider wall placements and onsite decorative truss configurations.'
      },
      {
        type: 'Interior Framing',
        image: '/images/back-entrance-1.jpg',
        description: 'Framing out the new laundry and WC spaces within the former dead zone.'
      },
      {
        type: 'Final Finishes',
        image: '/images/back-entrance-1.jpg',
        description: 'The onsite-built gazebo structure showcasing white posts, raw weatherboard cladding, and the structural decorative truss.'
      }
    ]
  },
  {
    id: 'pergola-replacement',
    title: 'Pergola Makeover',
    location: 'North West Coast, Tasmania',
    scope: 'Outdoor Pergola Replacement',
    heroImage: '/images/pergola-1.jpg',
    datePublished: '2024-08-10',
    dateModified: '2026-10-12',
    overview: 'Complete outdoor pergola replacement on Tasmania’s North West Coast. The old, deteriorated pergola was safely removed and replaced with a clean, structural treated pine frame. The new design matches the structural lines of the house, anchored securely to the existing red brick masonry to deliver a long-lasting, weather-resistant outdoor entertainment zone.',
    metrics: [
      { label: 'Year Completed', value: '2024' },
      { label: 'Structural System', value: 'Treated Pine Post & Rafter System' },
      { label: 'Timber Rating', value: 'H3/H4 Hazard Class Treated Pine Framing' },
      { label: 'Anchorage', value: 'Heavy Masonry Chemical Anchors to Solid Brickwork' },
      { label: 'Location', value: 'North West Coast, Tasmania' },
      { label: 'Lead Builder', value: 'Jacob Aubrey Ray Steers' },
      { label: 'Company', value: 'Aubreys Building' }
    ],
    gallery: [
      {
        type: 'Structural Details',
        image: '/images/blueprint-drawing.png',
        description: 'Detailed layout plan of the pine rafter spacing and wall plate anchorage.'
      },
      {
        type: 'Interior Framing',
        image: '/images/pergola-2.jpg',
        description: 'Tensioning and anchoring the structural post supports to the brick base.'
      },
      {
        type: 'Final Finishes',
        image: '/images/pergola-1.jpg',
        description: 'The finished treated pine pergola frame showing clean carpentered joints against the classic red brick home.'
      }
    ]
  },
  {
    id: 'lake-barrington-deck',
    title: 'Jarrah Deck',
    location: 'Lake Barrington, Tasmania',
    scope: 'Premium Outdoor Decking & Balustrade',
    heroImage: '/images/lake-barrington-1.jpg',
    datePublished: '2024-03-15',
    dateModified: '2026-10-12',
    overview: 'Perched overlooking the waters of Lake Barrington, this custom timber deck and balustrade was engineered to handle alpine wind loads and Tasmanian seasonal moisture. Built from select-grade Australian Jarrah hardwood decking on precision-spaced bearers and joists, the build maximizes panoramic lake and mountain views.',
    metrics: [
      { label: 'Year Completed', value: '2024' },
      { label: 'Structural System', value: 'Hardwood Decking & Timber Balustrade Post Grid' },
      { label: 'Timber Species', value: 'Select Grade Jarrah Hardwood & F7 Treated Substructure' },
      { label: 'Fixings & Hardware', value: 'Grade 316 Marine Stainless Steel Fasteners' },
      { label: 'Location', value: 'Lake Barrington, Tasmania' },
      { label: 'Lead Builder', value: 'Jacob Aubrey Ray Steers' },
      { label: 'Company', value: 'Aubreys Building' }
    ],
    gallery: [
      {
        type: 'Structural Details',
        image: '/images/blueprint-base.png',
        description: 'Sub-floor structural layout showing hardwood joist spans and bearer details.'
      },
      {
        type: 'Interior Framing',
        image: '/images/lake-barrington-1.jpg',
        description: 'Laying down the high-grade timber decking boards with precision spacer alignments.'
      },
      {
        type: 'Final Finishes',
        image: '/images/lake-barrington-1.jpg',
        description: 'The completed hardwood deck showcasing its rich warm tones and balustrade railing framing the panoramic lake view.'
      }
    ]
  }
];
