import { Link } from 'react-router-dom'
import { ArrowRight, Check, Hammer, Bath, Home, Trees } from 'lucide-react'
import LocationPageLayout from './LocationPageLayout'
import { SHEFFIELD_FAQS } from '../data/locationsData'
import { getLocationPageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const AreaSheffield = () => {
  const seo = PAGES_SEO['area-sheffield']
  const schema = getLocationPageSchema({
    locationName: 'Sheffield',
    serviceName: 'Builder & Carpentry Services Sheffield Tasmania',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/back-entrance-1.jpg`,
    areaServedNames: ['Sheffield', 'Lake Barrington', 'Kentish Tasmania'],
    faqs: SHEFFIELD_FAQS,
  })

  return (
    <LocationPageLayout
      pageKey="area-sheffield"
      schema={schema}
      locationName="Sheffield"
      eyebrow="Sheffield (7306) · Our Home Base"
      h1={
        <>
          Local Builder, Renovations &amp; Carpentry in <span className="text-gold">Sheffield</span>, Tasmania
        </>
      }
      heroLead="Based right in Sheffield (7306), Aubreys Building is led by licensed builder and master carpenter Jacob Aubrey Ray Steers—delivering home renovations, bathroom upgrades, timber-truss gazebos, and hardwood decks built for Kentish and Lake Barrington conditions."
      heroImage="/images/back-entrance-1.jpg"
      heroImageAlt="Sheffield rear entrance renovation featuring lounge, laundry, WC cavity sliders, Tasmanian Oak weatherboards, and onsite timber-truss gazebo"
      heroCaption="Completed and active Sheffield build: onsite decorative truss gazebo, Tasmanian Oak weatherboards, and internal laundry/WC renovation."
      faqHeading={
        <>
          Sheffield &amp; Lake Barrington <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Local building answers for Sheffield (7306), Lake Barrington, and surrounding Kentish property owners."
      faqs={SHEFFIELD_FAQS}
    >
      {/* Section 1: Local Base & Real Sheffield/Lake Barrington Craftsmanship */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Sheffield Builders &amp; Carpenters
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Rooted in Sheffield With Real Builds You Can Inspect
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Aubreys Building operates directly out of Sheffield (7306), building quality residential work across the Kentish municipality and out to Lake Barrington since 2016. Working in the foothills below Mount Roland means buildings face cold winter frosts, driving rain, and seasonal timber expansion and contraction that quickly expose shortcuts.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Our recent Sheffield renovation shows how we approach practical residential improvements: transforming an unused rear entrance into a cohesive living zone with a new lounge area, modern laundry, and powder room/WC accessed through heavy-duty ball-bearing cavity sliders. Outside, the facade was clad in rustic Tasmanian Oak weatherboards beneath an onsite-framed decorative timber-truss gazebo with custom matt-black intersection plates and Colorbond roofing.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                From{' '}
                <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                  custom home building and extensions
                </Link>{' '}
                to{' '}
                <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                  bathroom and wet-area renovations
                </Link>
                , every Sheffield project is built square, level, and plumb with Jacob personally onsite.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-5">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Built for Foothills &amp; Alpine Weather
              </h3>
              <ul className="space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">F7 &amp; H3/H4 Substructures:</strong> Specifying treated timber framing and well-drained bearers suited to damp winter ground conditions.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Select Australian Hardwoods &amp; Tas Oak:</strong> Using Select Grade Jarrah decking and Tasmanian Oak weatherboards properly spaced and fixed.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Grade 316 Marine Stainless Fixings:</strong> Preventing fastener staining and corrosion under high seasonal moisture.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Wet-Area &amp; Cold-Climate Framing:</strong> Ensuring internal bathrooms, laundries, and WCs have sound subfloors and proper extraction paths.
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Services & Local Project Evidence */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Sheffield Capabilities &amp; Case Studies
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Local Builds &amp; Core Building Services
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Home size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Home Extensions &amp; Floorplan Reconfigurations</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Reclaim dead spaces in older Sheffield cottages and farmhouses with structural framing, cavity slider doorways, lounge and laundry additions, and weatherboard exterior upgrades.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  to="/back-entrance-renovation.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors"
                >
                  <span>View Sheffield Case Study</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/home-building/"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-white/75 hover:text-gold transition-colors"
                >
                  <span>Home Building Service</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Bath size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Bathroom, Laundry &amp; Powder Room Renovations</h3>
              <p className="text-base text-white/75 leading-relaxed">
                From subfloor repairs and straight stud framing to coordinating local licensed plumbers, waterproofers, electricians, and tilers, we deliver practical wet areas built to handle cold Sheffield winters.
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
                <Trees size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Lake Barrington Hardwood Decks &amp; Balustrades</h3>
              <p className="text-base text-white/75 leading-relaxed">
                Minutes from Sheffield, our Lake Barrington Jarrah deck and matching balustrade project showcases precision joist spans, alpine wind engineering, and marine stainless hardware framing panoramic lake views.
              </p>
              <Link
                to="/lake-barrington-deck.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View Lake Barrington Case Study</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4">
              <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Hammer size={20} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-white">Onsite Timber-Truss Gazebos &amp; Pergolas</h3>
              <p className="text-base text-white/75 leading-relaxed">
                We frame decorative timber trusses onsite with Colorbond and translucent roof sheeting for year-round entertaining, or replace aging backyard pergolas with clean treated pine structures.
              </p>
              <Link
                to="/pergola-replacement.html"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-1"
              >
                <span>View Pergola Makeover Build</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Neighbouring Towns */}
      <section className="py-16 bg-charcoal">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="bg-darkgray border border-white/10 p-8 rounded-[2px] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-bold text-white">
                Servicing Nearby Towns From Sheffield
              </h2>
              <p className="text-sm md:text-base text-white/75 leading-relaxed">
                In addition to Sheffield and Lake Barrington, we regularly travel to{' '}
                <Link to="/areas-we-serve/latrobe/" className="text-gold underline hover:text-white">
                  Latrobe
                </Link>
                ,{' '}
                <Link to="/areas-we-serve/devonport/" className="text-gold underline hover:text-white">
                  Devonport
                </Link>
                , and{' '}
                <Link to="/areas-we-serve/ulverstone/" className="text-gold underline hover:text-white">
                  Ulverstone
                </Link>
                . View all service locations on our{' '}
                <Link to="/areas-we-serve/" className="text-gold underline hover:text-white">
                  Areas We Serve
                </Link>{' '}
                page or return to the{' '}
                <Link to="/" className="text-gold underline hover:text-white">
                  Aubreys Building homepage
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </LocationPageLayout>
  )
}

export default AreaSheffield
