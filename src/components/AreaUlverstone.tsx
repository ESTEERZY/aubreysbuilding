import { Link } from 'react-router-dom'
import { ArrowRight, Check, Hammer, Bath, Home, Anchor } from 'lucide-react'
import LocationPageLayout from './LocationPageLayout'
import { ULVERSTONE_FAQS } from '../data/locationsData'
import { getLocationPageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const AreaUlverstone = () => {
  const seo = PAGES_SEO['area-ulverstone']
  const schema = getLocationPageSchema({
    locationName: 'Ulverstone',
    serviceName: 'Builder & Carpentry Services Ulverstone Tasmania',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/lake-barrington-1.jpg`,
    areaServedNames: ['Ulverstone', 'Central Coast Tasmania', 'North West Coast Tasmania'],
    faqs: ULVERSTONE_FAQS,
  })

  return (
    <LocationPageLayout
      pageKey="area-ulverstone"
      schema={schema}
      locationName="Ulverstone"
      eyebrow="Ulverstone, Tasmania"
      h1={
        <>
          Licensed Builder, Renovations &amp; Carpentry in <span className="text-gold">Ulverstone</span>
        </>
      }
      heroLead="Coastal-resilient home building, brick-anchored pergolas, Jarrah decks, and structurally sound bathroom renovations across Ulverstone and the Central Coast—built hands-on by Jacob Aubrey Ray Steers."
      heroImage="/images/lake-barrington-1.jpg"
      heroImageAlt="Select Grade Jarrah hardwood decking and timber balustrade constructed by Aubreys Building"
      heroCaption="Weather-resilient timber craftsmanship: Select Grade Jarrah decking, F7 treated framing, and Grade 316 marine stainless steel fasteners."
      faqHeading={
        <>
          Ulverstone Building &amp; Renovation <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Helpful information for Ulverstone homeowners planning bathroom upgrades, outdoor structures, or residential extensions."
      faqs={ULVERSTONE_FAQS}
    >
      {/* Section 1: Ulverstone Coastal Living & Structural Integrity */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Ulverstone &amp; North West Coast
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Durable Carpentry &amp; Renovations Built for Ulverstone’s Coastal Climate
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Positioned along the Leven River and Bass Strait coastline, Ulverstone homes experience constant coastal air, seasonal wind gusts, and winter rain. Standard mild-steel fixings, undersized outdoor rafters, and unsealed wet-area timber framing deteriorate quickly in coastal environments unless materials and anchorage are specified correctly from the start.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Travelling from our Sheffield base across the North West Coast, Aubreys Building brings square, level, and plumb licensed carpentry to Ulverstone residences—whether updating an established brick home’s interior wet areas or building an outdoor deck and pergola engineered to handle coastal weather.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Review our core service pages for{' '}
                <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                  Bathroom Renovations
                </Link>{' '}
                and{' '}
                <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                  Home Building &amp; Extensions
                </Link>{' '}
                to see how we structure each stage from inspection to handover.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-5">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Material Standards for Ulverstone Builds
              </h3>
              <ul className="space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Grade 316 Marine Stainless Steel:</strong> Essential corrosion protection for coastal decks, balustrades, and exposed brackets.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Solid Masonry Anchorage:</strong> Chemical masonry anchors into red brick walls for pergolas and structural patio tie-ins.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Wet-Area Subfloor Soundness:</strong> Inspecting joists and floor levels in older coastal bathrooms before waterproofing and tiling.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Direct Builder Accountability:</strong> Jacob Aubrey Ray Steers reviews your site, quotes honestly, and works onsite on the build.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Ulverstone Services & Regional Proof */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Services Available in Ulverstone
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Outdoor Structures, Extensions &amp; Bathroom Renovations
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Anchor size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Brick-Anchored Pergolas &amp; Decks</h3>
              <p className="text-base text-white/75 leading-relaxed">
                As shown in our North West Coast pergola replacement and Lake Barrington Jarrah deck builds, we remove weathered structures safely and replace them with clean H3/H4 treated pine or Select Grade hardwood frames anchored for long-term coastal durability.
              </p>
              <Link
                to="/pergola-replacement.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View North West Pergola Case Study</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Bath size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Bathroom &amp; Wet-Area Renovations</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Complete subfloor and stud-frame remediation, cavity slider doorway installations, and coordinated licensed plumbing, electrical, waterproofing, and tiling for Ulverstone bathrooms and laundries.
              </p>
              <Link
                to="/bathroom-renovations/"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>Explore Bathroom Renovations</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Home size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Home Building &amp; Extensions</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Custom residential builds, living area extensions, exterior Tasmanian Oak weatherboard updates, and floorplan alterations supported by draftsmen and Tasmanian permit coordination.
              </p>
              <Link
                to="/home-building/"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>Explore Home Building Services</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Hammer size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Regional Craftsmanship Proof</h3>
              <p className="text-base text-white/75 leading-relaxed">
                While Ulverstone-specific project photos are pending addition to our gallery, our nearby Lake Barrington and Sheffield builds illustrate the structural precision we bring to every Central Coast site.
              </p>
              <Link
                to="/lake-barrington-deck.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View Lake Barrington Deck Build</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Neighbouring Areas */}
      <section className="py-16 bg-charcoal">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="bg-darkgray border border-white/10 p-8 rounded-[2px]">
            <h2 className="text-2xl font-bold text-white mb-3">
              Servicing Ulverstone &amp; Neighbouring Coastal Towns
            </h2>
            <p className="text-sm md:text-base text-white/75 leading-relaxed">
              We regularly work across Ulverstone, nearby{' '}
              <Link to="/areas-we-serve/devonport/" className="text-gold underline hover:text-white">
                Devonport
              </Link>
              ,{' '}
              <Link to="/areas-we-serve/latrobe/" className="text-gold underline hover:text-white">
                Latrobe
              </Link>
              , and inland{' '}
              <Link to="/areas-we-serve/sheffield/" className="text-gold underline hover:text-white">
                Sheffield
              </Link>
              . Visit our{' '}
              <Link to="/areas-we-serve/" className="text-gold underline hover:text-white">
                Areas We Serve hub
              </Link>{' '}
              or return to the{' '}
              <Link to="/" className="text-gold underline hover:text-white">
                Aubreys Building homepage
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </LocationPageLayout>
  )
}

export default AreaUlverstone
