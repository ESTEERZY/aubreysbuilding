import { Link } from 'react-router-dom'
import { ArrowRight, Check, Home, Hammer, Compass, TreePine } from 'lucide-react'
import ServicePageLayout from './ServicePageLayout'
import { HOME_BUILDING_FAQS } from '../data/servicesData'
import { getServicePageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const HomeBuilding = () => {
  const seo = PAGES_SEO['home-building']
  const schema = getServicePageSchema({
    serviceName: 'Home Building & Residential Extensions Devonport',
    serviceType: 'Custom Home Building & Residential Carpentry',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/back-entrance-1.jpg`,
    faqs: HOME_BUILDING_FAQS,
  })

  const buildingServices = [
    {
      icon: Home,
      title: 'Custom New Homes & Structural Carpentry',
      body: 'From ground-up residential builds to structural timber framing, we build custom homes tailored to your block, orientation, and everyday family living—never cookie-cutter volume shortcuts.',
    },
    {
      icon: Hammer,
      title: 'Home Extensions & Floorplan Reconfigurations',
      body: 'Turn dead hallways, dated lean-tos, or cramped rear entries into functional living zones, extra bedrooms, or integrated laundry and wet-area spaces with seamless structural tie-ins.',
    },
    {
      icon: Compass,
      title: 'Exterior Cladding & Structural Remediation',
      body: 'Update tired exteriors with durable Tasmanian Oak weatherboards, roof framing adjustments, and masonry-anchored structural additions engineered for North West Tasmanian weather.',
    },
    {
      icon: TreePine,
      title: 'Hardwood Decks, Pergolas & Timber-Truss Gazebos',
      body: 'Extend indoor living outside with Select Grade Jarrah decks, H3/H4 treated pine pergolas, and onsite custom-framed timber-truss gazebos built to frame coastal or mountain views.',
    },
  ]

  const buildStages = [
    {
      stage: '01',
      title: 'Site Walk & Practical Brief',
      detail: 'We meet on your Devonport or North West Coast site to review slope, access, wind exposure, existing house structure, and what you want the finished build to achieve.',
    },
    {
      stage: '02',
      title: 'Plans, Draftsman & Tasmanian Permits',
      detail: 'Where architectural drawings, engineering, or local council planning and building permits are required, we coordinate cleanly with draftsmen and specialist consultants.',
    },
    {
      stage: '03',
      title: 'Detailed Scope & Formal Contract',
      detail: 'Following plan review and site assessment, we issue a clear written quote and contract outlining specifications, stages, and realistic build timelines.',
    },
    {
      stage: '04',
      title: 'Onsite Framing & Weatherproofing',
      detail: 'Jacob and the Aubreys Building team execute structural framing, subfloors, trusses, cladding, and roofing with strict square, level, and plumb tolerances.',
    },
    {
      stage: '05',
      title: 'Trade Fit-Off & Final Walkthrough',
      detail: 'Trusted local plumbers, electricians, and finishing trades complete internal fit-off before a final builder walkthrough and handover.',
    },
  ]

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <ServicePageLayout
      pageKey="home-building"
      schema={schema}
      eyebrow="Home Building Devonport"
      h1={
        <>
          Home Building &amp; Residential Extensions in <span className="text-gold">Devonport</span> &amp; Tasmania
        </>
      }
      heroLead="Precision carpentry, custom residential building, and structural home extensions across Devonport, Sheffield, Latrobe, and the North West Coast. Delivered hands-on by licensed builder Jacob Aubrey Ray Steers."
      heroImage="/images/lake-barrington-1.jpg"
      heroImageAlt="Custom Select Grade Jarrah hardwood deck and structural balustrade built by Aubreys Building overlooking Lake Barrington, Tasmania"
      primaryCtaLabel="Request a Build Consultation"
      faqHeading={
        <>
          Home Building <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Key questions answered for homeowners planning a custom build, structural extension, or major renovation in Devonport and North West Tasmania."
      faqs={HOME_BUILDING_FAQS}
    >
      {/* Section 1: Builder-Led Home Building Philosophy */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Custom Home Builder Devonport
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Precision Carpentry at the Heart of Every Home Build
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Good home building is defined long before paint touches plaster. When framing is cut accurately, bearers and joists are set dead level, and roof trusses are braced properly, every trade that follows—from cladding and window installation to cabinetry and internal doors—fits without compromise.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                At Aubreys Building, founder Jacob Aubrey Ray Steers learned his craft from the ground up with one rule: <em>Square, Level &amp; Plumb</em>. Whether you are planning a custom residence, opening up an existing home in Devonport or Latrobe with a structural extension, or upgrading your outdoor living footprint, you deal directly with the licensed builder on the tools.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                If your extension or whole-home renovation also includes upgrading wet areas, we seamlessly integrate internal{' '}
                <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                  bathroom renovations in Devonport
                </Link>{' '}
                alongside laundries, powder rooms, and living room additions under one coordinated build schedule.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Built for North West Tasmanian Sites
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Residential sites across Devonport and the Cradle Coast present distinct conditions that require practical local experience:
              </p>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Coastal Wind &amp; Salt Air:</strong> Grade 316 marine stainless steel fasteners and secure masonry anchorage for exposed{' '}
                    <Link to="/areas-we-serve/devonport/" className="text-gold underline hover:text-white">
                      Devonport
                    </Link>
                    ,{' '}
                    <Link to="/areas-we-serve/port-sorell/" className="text-gold underline hover:text-white">
                      Port Sorell
                    </Link>
                    , and{' '}
                    <Link to="/areas-we-serve/ulverstone/" className="text-gold underline hover:text-white">
                      Ulverstone
                    </Link>{' '}
                    blocks.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Alpine Frost &amp; Moisture:</strong> Durable F7 treated substructures, H3/H4 framing where exposed, and select Australian hardwoods suited to{' '}
                    <Link to="/areas-we-serve/sheffield/" className="text-gold underline hover:text-white">
                      Sheffield
                    </Link>{' '}
                    and Lake Barrington winters.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={16} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Established Brick &amp; Timber Homes:</strong> Careful structural tie-ins and wall framing adjustments in{' '}
                    <Link to="/areas-we-serve/latrobe/" className="text-gold underline hover:text-white">
                      Latrobe
                    </Link>{' '}
                    and across our{' '}
                    <Link to="/areas-we-serve/" className="text-gold underline hover:text-white">
                      North West Coast service areas
                    </Link>
                    .
                  </span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Home Building Capabilities */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Building Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              New Homes, Extensions &amp; Architectural Timber Structures
            </h2>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              Every project is scoped honestly to match your site, budget, and building goals across Devonport and surrounding communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {buildingServices.map((service) => {
              const Icon = service.icon
              return (
                <article
                  key={service.title}
                  className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4 hover:border-gold/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <p className="text-base text-white/75 leading-relaxed">{service.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Build Process */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Step-by-Step Delivery
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                How Your Home Build Moves From Plan to Handover
              </h2>
            </div>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="self-start lg:self-auto border border-gold/50 text-gold px-7 py-3.5 text-xs font-bold tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-300 inline-flex items-center gap-2 rounded-[2px]"
            >
              <span>Start With an Onsite Review</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildStages.map((item) => (
              <li
                key={item.stage}
                className="bg-darkgray border border-white/10 p-7 rounded-[2px] space-y-3"
              >
                <span className="text-3xl font-black text-gold/70 font-mono block">
                  {item.stage}
                </span>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm md:text-base text-white/75 leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 4: Featured Local Builds & Surrounding Location Pages */}
      <section className="py-20 bg-darkgray">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Completed &amp; Current Local Builds
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Explore Our Work Across Sheffield, Lake Barrington &amp; the North West Coast
            </h2>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              Inspect our real residential extensions, outdoor timber structures, and carpentry case studies built for Tasmanian homeowners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/back-entrance-1.jpg"
                alt="Rear entrance residential extension in Sheffield with Tasmanian Oak weatherboards and onsite timber-truss gazebo"
                width={1024}
                height={770}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-7 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    Sheffield, Tasmania
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Living Area, Laundry, WC &amp; Timber-Truss Gazebo
                  </h3>
                  <p className="text-sm md:text-base text-white/75 leading-relaxed">
                    Converted an unused rear entrance into a complete living zone featuring new lounge space, laundry, and powder room/WC via cavity sliders, re-clad in Tasmanian Oak weatherboards beneath an onsite-framed decorative truss gazebo.
                  </p>
                </div>
                <Link
                  to="/back-entrance-renovation.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>Explore Sheffield Renovation Case Study</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/lake-barrington-1.jpg"
                alt="Large-scale Jarrah hardwood timber deck and matching balustrade overlooking Lake Barrington"
                width={1024}
                height={770}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-7 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    Lake Barrington, Tasmania
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Alpine-Engineered Jarrah Hardwood Deck
                  </h3>
                  <p className="text-sm md:text-base text-white/75 leading-relaxed">
                    Custom Select Grade Jarrah deck and matching balustrade built on F7 treated framing with Grade 316 marine stainless steel fasteners to handle alpine wind loads and seasonal moisture.
                  </p>
                </div>
                <Link
                  to="/lake-barrington-deck.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>Explore Lake Barrington Case Study</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/pergola-2.jpg"
                alt="Treated pine pergola rafters and posts anchored to brick home on Tasmania's North West Coast"
                width={1024}
                height={770}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-7 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    North West Coast, Tasmania
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Treated Pine Pergola Replacement
                  </h3>
                  <p className="text-sm md:text-base text-white/75 leading-relaxed">
                    Safe removal of an aged structure and replacement with H3/H4 treated pine posts and rafters chemically anchored to existing solid brick masonry.
                  </p>
                </div>
                <Link
                  to="/pergola-replacement.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>Explore North West Coast Pergola Build</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/gazebo-insta.jpg"
                alt="Custom outdoor gazebo and timber deck built over former pool area on Tasmania's North West Coast"
                width={819}
                height={1024}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-7 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    North West Coast, Tasmania
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    Custom Outdoor Gazebo &amp; Deck Conversion
                  </h3>
                  <p className="text-sm md:text-base text-white/75 leading-relaxed">
                    A tailored outdoor entertaining space featuring custom timber decking and shelter built over a former pool footprint. Also upgrading interior rooms? Explore our{' '}
                    <Link to="/bathroom-renovations/" className="text-gold underline hover:text-white transition-colors">
                      Devonport bathroom renovation service
                    </Link>
                    .
                  </p>
                </div>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>Return to Aubreys Building Homepage</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </ServicePageLayout>
  )
}

export default HomeBuilding
