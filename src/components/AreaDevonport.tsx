import { Link } from 'react-router-dom'
import { ArrowRight, Check, Bath, Home, Hammer, Shield } from 'lucide-react'
import LocationPageLayout from './LocationPageLayout'
import { DEVONPORT_FAQS } from '../data/locationsData'
import { getLocationPageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const AreaDevonport = () => {
  const seo = PAGES_SEO['area-devonport']
  const schema = getLocationPageSchema({
    locationName: 'Devonport',
    serviceName: 'Builder & Bathroom Renovations Devonport',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/pergola-1.jpg`,
    areaServedNames: ['Devonport', 'North West Coast Tasmania'],
    faqs: DEVONPORT_FAQS,
  })

  return (
    <LocationPageLayout
      pageKey="area-devonport"
      schema={schema}
      locationName="Devonport"
      eyebrow="Devonport, Tasmania"
      h1={
        <>
          Licensed Builder &amp; <span className="text-gold">Bathroom Renovations</span> in Devonport
        </>
      }
      heroLead="Practical bathroom renovations, structural home extensions, weatherboard and brick carpentry, and coastal-grade outdoor builds in Devonport—delivered directly by Sheffield-based licensed builder Jacob Aubrey Ray Steers."
      heroImage="/images/pergola-1.jpg"
      heroImageAlt="Masonry-anchored treated pine pergola built onto a red brick residence on Tasmania’s North West Coast"
      heroCaption="North West Coast structural carpentry: H3/H4 treated pine framing anchored cleanly to established brick masonry."
      faqHeading={
        <>
          Devonport Building &amp; Renovation <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Straightforward answers for Devonport homeowners planning a bathroom upgrade, structural alteration, or outdoor build."
      faqs={DEVONPORT_FAQS}
    >
      {/* Section 1: Understanding Devonport Homes & Coastal Conditions */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Devonport Residential Building
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Carpentry &amp; Building Suited to Devonport’s Coastal Homes
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Devonport sits right at the mouth of the Mersey River on Bass Strait, and that coastal position leaves a clear mark on local housing stock. Across established brick-veneer homes, mid-century weatherboard residences, and sloped blocks overlooking the river or coast, salt-laden winds and seasonal winter moisture test every external joint, subfloor bearer, and wet-area wall frame.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Aubreys Building services Devonport directly from our nearby Sheffield base, bringing hands-on licensed carpentry and straightforward builder communication to local homeowners. Rather than handing projects off to layers of supervisors, Jacob Aubrey Ray Steers inspects your site, assesses the existing structure, and builds alongside the team from framing through to fit-off.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Whether you need a complete{' '}
                <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                  bathroom renovation in Devonport
                </Link>{' '}
                or structural{' '}
                <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                  home building and extensions
                </Link>
                , we focus on getting the structure square, level, and plumb behind the finished surfaces.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-5">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Practical Priorities for Devonport Properties
              </h3>
              <ul className="space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Wet-Area Subfloor Checks:</strong> Inspecting joists and bearers in older Devonport bathrooms before new waterproofing and tiling are installed.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Coastal Corrosion Resistance:</strong> Using Grade 316 marine stainless steel fasteners and H3/H4 or F7 treated framing in exposed coastal positions.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Clean Brick &amp; Weatherboard Tie-Ins:</strong> Heavy chemical masonry anchors and accurate timber flashings when extending classic brick homes.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Condensation &amp; Ventilation Pathways:</strong> Planning duct routes and framing clearances so coastal dampness does not linger inside wall cavities.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Core Devonport Services */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Services in Devonport
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Bathroom Renovations, Extensions &amp; Carpentry in Devonport
            </h2>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              From internal wet-area alterations to structural additions and outdoor living platforms, every job is quoted cleanly following an onsite inspection.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Bath size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Bathroom &amp; Wet-Area Renovations</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Older Devonport bathrooms frequently sit on uneven timber floors or tight footprints built decades ago. We strip back dated linings, rectify compromised subfloor joists and out-of-plumb studs, install cavity sliders where swinging doors waste space, and coordinate licensed plumbers, electricians, waterproofers, and tilers through to fit-off.
              </p>
              <Link
                to="/bathroom-renovations/"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>Explore Bathroom Renovations Devonport</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Home size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Home Building &amp; Structural Extensions</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Planning to expand a living area, convert an underused rear entrance into a lounge and laundry zone, or build a custom residence? We manage structural framing, wall reconfigurations, Tasmanian Oak weatherboard cladding updates, and draftsman/permit coordination under Tasmanian building standards.
              </p>
              <Link
                to="/home-building/"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>Explore Home Building &amp; Extensions</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Hammer size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Hardwood Decks, Pergolas &amp; Gazebos</h3>
              <p className="text-base text-white/75 leading-relaxed">
                From replacing weathered backyard pergolas anchored to red brick residences to framing Select Grade Jarrah decks and onsite timber-truss gazebos, we build outdoor living structures engineered for Tasmanian wind and seasonal moisture.
              </p>
              <Link
                to="/pergola-replacement.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>See North West Coast Pergola Case Study</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Shield size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Permits, Draftsmen &amp; Clear Quoting</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Before any contract is signed, Jacob inspects your Devonport home in person, clarifies whether draftsmen, building surveyors, or council approvals apply to your scope, and issues a detailed written quote with realistic timeframes.
              </p>
              <Link
                to="/back-entrance-renovation.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View Nearby Sheffield Renovation Build</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Genuine Regional Proof & Neighbouring Towns */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Regional Evidence &amp; Neighbouring Areas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Nearby Builds &amp; Neighbouring Service Towns
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Our workshop sits just inland in{' '}
              <Link to="/areas-we-serve/sheffield/" className="text-gold underline hover:text-white">
                Sheffield
              </Link>
              , and we work regularly along the corridor connecting{' '}
              <Link to="/areas-we-serve/latrobe/" className="text-gold underline hover:text-white">
                Latrobe
              </Link>
              ,{' '}
              <Link to="/areas-we-serve/port-sorell/" className="text-gold underline hover:text-white">
                Port Sorell
              </Link>
              , Devonport, and{' '}
              <Link to="/areas-we-serve/ulverstone/" className="text-gold underline hover:text-white">
                Ulverstone
              </Link>
              {' '}— including nearby Devonport localities such as East Devonport, Spreyton, Don, Miandetta, Stony Rise, Ambleside, Quoiba, and Tugrah. Explore our completed regional case studies or return to the{' '}
              <Link to="/areas-we-serve/" className="text-gold underline hover:text-white">
                Areas We Serve hub
              </Link>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/pergola-replacement.html"
              className="group p-6 bg-darkgray border border-white/10 rounded-[2px] hover:border-gold/50 transition-colors space-y-2"
            >
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold block">
                North West Coast, TAS
              </span>
              <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                Brick-Anchored Pergola Replacement
              </h3>
              <p className="text-sm text-white/70">
                H3/H4 treated pine rafter structure secured to classic red brick masonry.
              </p>
            </Link>

            <Link
              to="/back-entrance-renovation.html"
              className="group p-6 bg-darkgray border border-white/10 rounded-[2px] hover:border-gold/50 transition-colors space-y-2"
            >
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold block">
                Sheffield, TAS
              </span>
              <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                Living, Laundry, WC &amp; Gazebo Build
              </h3>
              <p className="text-sm text-white/70">
                Cavity slider wet-area framing, Tasmanian Oak weatherboards, and onsite truss gazebo.
              </p>
            </Link>

            <Link
              to="/lake-barrington-deck.html"
              className="group p-6 bg-darkgray border border-white/10 rounded-[2px] hover:border-gold/50 transition-colors space-y-2"
            >
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold block">
                Lake Barrington, TAS
              </span>
              <h3 className="text-lg font-bold text-white group-hover:text-gold transition-colors">
                Select Grade Jarrah Hardwood Deck
              </h3>
              <p className="text-sm text-white/70">
                F7 treated substructure and 316 marine stainless fasteners built for harsh weather.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </LocationPageLayout>
  )
}

export default AreaDevonport
