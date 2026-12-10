import { Link } from 'react-router-dom'
import { ArrowRight, Check, Bath, Home, Wrench, Compass } from 'lucide-react'
import LocationPageLayout from './LocationPageLayout'
import { LATROBE_FAQS } from '../data/locationsData'
import { getLocationPageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const AreaLatrobe = () => {
  const seo = PAGES_SEO['area-latrobe']
  const schema = getLocationPageSchema({
    locationName: 'Latrobe',
    serviceName: 'Builder & Bathroom Renovations Latrobe Tasmania',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/back-entrance-1.jpg`,
    areaServedNames: ['Latrobe', 'North West Coast Tasmania'],
    faqs: LATROBE_FAQS,
  })

  return (
    <LocationPageLayout
      pageKey="area-latrobe"
      schema={schema}
      locationName="Latrobe"
      eyebrow="Latrobe, Tasmania"
      h1={
        <>
          Licensed Builder &amp; <span className="text-gold">Renovations</span> in Latrobe, Tasmania
        </>
      }
      heroLead="Structural home renovations, bathroom framing and trade coordination, weatherboard updates, and custom outdoor carpentry for Latrobe homeowners—working directly with Sheffield-based builder Jacob Aubrey Ray Steers."
      heroImage="/images/back-entrance-1.jpg"
      heroImageAlt="Residential floorplan renovation with Tasmanian Oak weatherboards and onsite timber gazebo by Aubreys Building"
      heroCaption="Nearby Sheffield residential renovation showcasing cavity slider framing, laundry/WC additions, and Tasmanian Oak weatherboards."
      faqHeading={
        <>
          Latrobe Building &amp; Renovation <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Practical guidance for Latrobe homeowners considering a bathroom renovation, home extension, or structural carpentry update."
      faqs={LATROBE_FAQS}
    >
      {/* Section 1: Latrobe Housing Context */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Latrobe Residential Carpentry
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Thoughtful Structural Upgrades for Latrobe’s Established &amp; Growing Homes
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Positioned along the Mersey River valley between our Sheffield workshop and coastal Devonport, Latrobe combines heritage timber cottages, classic brick family homes, and modern residential blocks. Renovating or extending in Latrobe often means respecting original proportions while bringing wet areas, subfloors, and living zones up to modern standards.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Aubreys Building approaches every Latrobe project with hands-on carpentry discipline. Before finishes go on, we check subfloor bearers and joists for damp or settlement, straighten wall framing, and plan logical access—such as using heavy-duty cavity sliders in compact bathrooms, laundries, and powder rooms so doors never clash with fixtures.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Explore our dedicated{' '}
                <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                  Bathroom Renovations
                </Link>{' '}
                and{' '}
                <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                  Home Building &amp; Extensions
                </Link>{' '}
                pages for full scope and process details.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-5">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Common Focus Areas in Latrobe Homes
              </h3>
              <ul className="space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Older Subfloor Remediation:</strong> Identifying timber moisture or uneven floor levels around older Latrobe bathrooms and laundries before re-sheeting.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Space-Saving Cavity Sliders:</strong> Reframing tight hallways and bathroom/WC entries to unlock cleaner room layouts.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Tasmanian Oak Weatherboards:</strong> Replacing dated exterior cladding cleanly while matching existing roofline geometry.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Valley Frost &amp; Moisture Control:</strong> Planning bathroom exhaust ducting and treated external framing for cool Mersey Valley mornings.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Latrobe Services */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              How We Help Latrobe Homeowners
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Renovations, Wet Areas &amp; Structural Carpentry in Latrobe
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Bath size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Bathroom &amp; Laundry Upgrades</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Whether modernising an older main bathroom or turning a cramped rear utility zone into a clean laundry and powder room, we build straight frames, coordinate licensed plumbers, waterproofers, electricians, and tilers, and finish joinery cleanly.
              </p>
              <Link
                to="/bathroom-renovations/"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>See Bathroom Renovation Process</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Home size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Home Extensions &amp; Custom Building</h3>
              <p className="text-base text-white/75 leading-relaxed">
                From adding a new lounge or rear living extension to custom residential builds, we coordinate draftsmen, Tasmanian council permits where applicable, structural framing, and complete exterior and interior carpentry.
              </p>
              <Link
                to="/home-building/"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>See Home Building Services</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Wrench size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Decks, Pergolas &amp; Gazebos</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Upgrade outdoor entertaining with Select Grade Jarrah decks, brick-anchored treated pine pergolas, or custom onsite timber-truss gazebos fitted with Colorbond and translucent roof panels.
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
                <Compass size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Nearby Proven Project Work</h3>
              <p className="text-base text-white/75 leading-relaxed">
                While Latrobe-specific case study photography is being catalogued, you can review our nearby Sheffield living, laundry, WC, and gazebo build to see Aubreys Building’s framing and finish standards firsthand.
              </p>
              <Link
                to="/back-entrance-renovation.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>Inspect Sheffield Case Study</span>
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
              Connected Across the Latrobe–Devonport–Sheffield Corridor
            </h2>
            <p className="text-sm md:text-base text-white/75 leading-relaxed">
              We serve Latrobe alongside neighbouring{' '}
              <Link to="/areas-we-serve/devonport/" className="text-gold underline hover:text-white">
                Devonport
              </Link>
              ,{' '}
              <Link to="/areas-we-serve/port-sorell/" className="text-gold underline hover:text-white">
                Port Sorell
              </Link>
              , and our home base in{' '}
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

export default AreaLatrobe
