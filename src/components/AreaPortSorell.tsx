import { Link } from 'react-router-dom'
import { ArrowRight, Check, Bath, Home, Hammer, ShieldCheck } from 'lucide-react'
import LocationPageLayout from './LocationPageLayout'
import { PORT_SORELL_FAQS } from '../data/locationsData'
import { getLocationPageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const AreaPortSorell = () => {
  const seo = PAGES_SEO['area-port-sorell']
  const schema = getLocationPageSchema({
    locationName: 'Port Sorell',
    serviceName: 'Builder & Bathroom Renovations Port Sorell Tasmania',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/lake-barrington-1.jpg`,
    areaServedNames: ['Port Sorell', 'North West Coast Tasmania'],
    faqs: PORT_SORELL_FAQS,
  })

  return (
    <LocationPageLayout
      pageKey="area-port-sorell"
      schema={schema}
      locationName="Port Sorell"
      eyebrow="Port Sorell, Tasmania"
      h1={
        <>
          Licensed Builder, Renovations &amp; Carpentry in <span className="text-gold">Port Sorell</span>
        </>
      }
      heroLead="Coastal-resilient bathroom renovations, custom home building, extensions, hardwood decking, and outdoor structures in Port Sorell—delivered directly by licensed builder Jacob Aubrey Ray Steers."
      heroImage="/images/gazebo-insta.jpg"
      heroImageAlt="Custom outdoor gazebo and hardwood timber deck built by Aubreys Building on Tasmania’s North West Coast"
      heroCaption="North West Coast outdoor living carpentry: custom timber shelter and hardwood deck conversion built for coastal conditions."
      faqHeading={
        <>
          Port Sorell Building &amp; Renovation <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Clear, practical guidance for Port Sorell homeowners planning a coastal bathroom upgrade, home extension, or outdoor timber structure."
      faqs={PORT_SORELL_FAQS}
    >
      {/* Section 1: Port Sorell Coastal Environment & Building Priorities */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Port Sorell &amp; Rubicon Coast
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Coastal Carpentry &amp; Renovations Built for Port Sorell’s Salt-Air Exposure
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Bordered by Bass Strait and the Rubicon Estuary, Port Sorell combines permanent family residences, established coastal brick homes, and beachside properties exposed to salt-laden breezes and winter humidity. In this coastal corridor, standard mild-steel hardware corrodes rapidly, unvented wet areas trap condensation, and outdoor decks or pergolas need properly treated substructures to last.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Operating from our Sheffield workshop across the Latrobe–Port Sorell corridor, Aubreys Building approaches coastal building with strict material discipline and direct builder accountability. Jacob Aubrey Ray Steers inspects every property in person, assesses structural framing and subfloor health, and stays onsite through completion.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Explore our dedicated service pages for{' '}
                <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                  Bathroom Renovations
                </Link>{' '}
                and{' '}
                <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                  Home Building &amp; Extensions
                </Link>{' '}
                to review how we deliver projects from initial consultation to handover.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-5">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Key Considerations for Port Sorell Homes
              </h3>
              <ul className="space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Marine-Grade 316 Stainless Fasteners:</strong> Essential on coastal decks, balustrades, pergolas, and exterior framing near the estuary.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Coastal Moisture &amp; Bathroom Ventilation:</strong> Careful framing clearances and trade coordination so damp sea air never lingers inside bathroom cavities.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Treated Substructures &amp; Hardwoods:</strong> F7 treated subfloor framing and H3/H4 structural pine paired with durable Select Grade Jarrah or Tasmanian Oak.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Nearby Rubicon Catchment:</strong> Also servicing adjacent coastal localities including Shearwater, Hawley Beach, Wesley Vale, and Sassafras.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Port Sorell Services */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Services in Port Sorell
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Bathroom Renovations, Extensions &amp; Coastal Outdoor Carpentry
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Bath size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Bathroom &amp; Ensuite Renovations</h3>
              <p className="text-base text-white/75 leading-relaxed">
                From refreshing an older coastal bathroom to reconfiguring a tight ensuite with heavy-duty cavity sliders, we check subfloor joists and wall plumbness before coordinating licensed local plumbers, electricians, waterproofers, and tilers.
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
              <h3 className="text-2xl font-bold text-white">Home Building &amp; Living Extensions</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Extend your coastal floorplan with structural additions, rear-entrance living and laundry transformations, weatherboard cladding updates, and clear Tasmanian council permit and draftsman coordination.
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
              <h3 className="text-2xl font-bold text-white">Coastal Decks, Gazebos &amp; Pergolas</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Make the most of Port Sorell outdoor living with Select Grade Jarrah decks fixed with 316 marine stainless steel, brick-anchored treated pine pergolas, and custom onsite timber-truss gazebos with Colorbond roofing.
              </p>
              <Link
                to="/lake-barrington-deck.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View Jarrah Deck Case Study</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <ShieldCheck size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Regional Proof &amp; Masonry Tie-Ins</h3>
              <p className="text-base text-white/75 leading-relaxed">
                While Port Sorell-specific case studies are being added to our gallery, our North West Coast pergola replacement and Sheffield living/laundry/WC renovation demonstrate the framing accuracy and finish standard we bring to every build.
              </p>
              <Link
                to="/pergola-replacement.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View North West Pergola Build</span>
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
              Connected Across Port Sorell, Latrobe &amp; Devonport
            </h2>
            <p className="text-sm md:text-base text-white/75 leading-relaxed">
              We service Port Sorell alongside neighbouring{' '}
              <Link to="/areas-we-serve/latrobe/" className="text-gold underline hover:text-white">
                Latrobe
              </Link>{' '}
              and{' '}
              <Link to="/areas-we-serve/devonport/" className="text-gold underline hover:text-white">
                Devonport
              </Link>
              , connecting back to our workshop base in{' '}
              <Link to="/areas-we-serve/sheffield/" className="text-gold underline hover:text-white">
                Sheffield
              </Link>
              . Browse all regions on our{' '}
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

export default AreaPortSorell
