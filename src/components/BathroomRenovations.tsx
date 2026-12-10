import { Link } from 'react-router-dom'
import { ArrowRight, Check, Wrench, Layers, ClipboardCheck, Droplets } from 'lucide-react'
import ServicePageLayout from './ServicePageLayout'
import { BATHROOM_FAQS } from '../data/servicesData'
import { getServicePageSchema, PAGES_SEO, SITE_URL } from '../utils/seoData'

const BathroomRenovations = () => {
  const seo = PAGES_SEO['bathroom-renovations']
  const schema = getServicePageSchema({
    serviceName: 'Bathroom Renovations Devonport',
    serviceType: 'Bathroom Renovation & Wet-Area Building',
    description: seo.description,
    pagePath: seo.canonicalPath,
    ogImage: seo.ogImage || `${SITE_URL}/images/back-entrance-1.jpg`,
    faqs: BATHROOM_FAQS,
  })

  const scopeItems = [
    {
      icon: Layers,
      title: 'Subfloor & Structural Framing Checks',
      body: 'Older Devonport homes often hide moisture-affected joists, uneven floor boards, or out-of-plumb stud walls behind dated linings. We inspect and rectify structural timber framing so waterproofing membranes and tiles sit on a square, level, and plumb base.',
    },
    {
      icon: Wrench,
      title: 'Layout Reconfigurations & Cavity Sliders',
      body: 'Where an existing bathroom, ensuite, or combined laundry-WC feels cramped, we reframe internal walls, resize doorways, and install heavy-duty cavity sliders to reclaim usable floor space without extending the footprint.',
    },
    {
      icon: Droplets,
      title: 'Wet-Area Preparation & Trade Coordination',
      body: 'A durable bathroom renovation in Tasmania depends on clean sequencing between carpentry and specialist wet-area trades. We coordinate trusted local licensed plumbers, electricians, waterproofers, and tilers so every rough-in, fall, and seal lines up cleanly.',
    },
    {
      icon: ClipboardCheck,
      title: 'Fixtures, Joinery & Practical Storage',
      body: 'From vanity wall backing and recessed shower niche framing to skirting, architraves, and door hardware, every carpentry detail is measured and fitted for daily durability.',
    },
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Onsite Inspection in Devonport',
      text: 'Jacob visits your home to measure the room, inspect subfloor access and wall structure, discuss how you use the space, and note plumbing and ventilation paths.',
    },
    {
      step: '02',
      title: 'Clear Scope, Approvals & Written Quote',
      text: 'You receive a transparent written quote outlining structural carpentry, trade coordination, and whether any plumbing or building permits apply under Tasmanian rules before contract signing.',
    },
    {
      step: '03',
      title: 'Strip-Out & Structural Carpentry',
      text: 'Existing fixtures and linings are stripped back cleanly so joists, bearers, wall studs, noggings, and cavity slider frames can be repaired or reframed square, level, and plumb.',
    },
    {
      step: '04',
      title: 'Rough-Ins, Linings & Waterproofing',
      text: 'Licensed plumbers and electricians complete rough-ins inside the prepared frame before wet-area sheeting, waterproofing, and tiling proceed in proper sequence.',
    },
    {
      step: '05',
      title: 'Fit-Off, Final Carpentry & Handover',
      text: 'Vanities, screens, tapware, architraves, doors, and hardware are fitted and checked personally so the finished bathroom is ready for everyday family use.',
    },
  ]

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <ServicePageLayout
      pageKey="bathroom-renovations"
      schema={schema}
      eyebrow="Bathroom Renovations Devonport"
      h1={
        <>
          Bathroom Renovations <span className="text-gold">Devonport</span> &amp; North West Tasmania
        </>
      }
      heroLead="Practical, structurally sound bathroom renovations led by licensed builder and master carpenter Jacob Aubrey Ray Steers. Built square, level, and plumb from subfloor framing through to final fit-off across Devonport, Sheffield, Latrobe, and the North West Coast."
      heroImage="/images/back-entrance-1.jpg"
      heroImageAlt="Aubreys Building Sheffield renovation project featuring interior laundry and powder room framing, cavity sliders, and Tasmanian Oak weatherboard finishes"
      primaryCtaLabel="Request a Bathroom Quote"
      faqHeading={
        <>
          Bathroom Renovation <span className="text-gold">FAQs.</span>
        </>
      }
      faqIntro="Straightforward answers for Devonport and North West Tasmanian homeowners planning a bathroom, ensuite, or wet-area renovation."
      faqs={BATHROOM_FAQS}
    >
      {/* Section 1: Local Context & Why Structure Comes First */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Bathroom Renovator Devonport
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Built Properly Behind the Tiles, Not Just on the Surface
              </h2>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                A successful <strong>bathroom renovation in Devonport</strong> starts well before the first tile is laid. Across established brick residences and older weatherboard homes in{' '}
                <Link to="/areas-we-serve/devonport/" className="text-gold underline hover:text-white transition-colors">
                  Devonport
                </Link>{' '}
                and neighbouring{' '}
                <Link to="/areas-we-serve/latrobe/" className="text-gold underline hover:text-white transition-colors">
                  Latrobe
                </Link>
                , wet areas carry decades of steam, plumbing changes, and timber movement.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                As a local licensed builder and master carpenter, Aubreys Building approaches every bathroom renovation Tasmania homeowners entrust to us from the frame out. If floor joists have softened around an old shower base, or wall studs sit out of plumb, covering them up with new sheeting only invites cracked grout and premature waterproofing failure. We fix the underlying structure first so every lining, fall, vanity, and screen sits true.
              </p>
              <p className="text-base md:text-lg text-white/80 leading-relaxed">
                Whether you are updating a tired main family bathroom, modernising a compact ensuite, or combining a laundry and powder room upgrade with a wider residential alteration, you work directly with Jacob from initial site inspection through to handover.
              </p>
            </div>

            <aside className="lg:col-span-5 bg-darkgray border border-white/10 p-8 rounded-[2px] space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">
                Devonport &amp; North West Coverage
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Operating from our base in{' '}
                <Link to="/areas-we-serve/sheffield/" className="text-gold underline hover:text-white transition-colors">
                  Sheffield (7306)
                </Link>
                , we complete bathroom renovations and wet-area carpentry across:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/85">
                {[
                  { label: 'Devonport, TAS', to: '/areas-we-serve/devonport/' },
                  { label: 'Latrobe, TAS', to: '/areas-we-serve/latrobe/' },
                  { label: 'Sheffield (7306)', to: '/areas-we-serve/sheffield/' },
                  { label: 'Ulverstone, TAS', to: '/areas-we-serve/ulverstone/' },
                  { label: 'Port Sorell, TAS', to: '/areas-we-serve/port-sorell/' },
                  { label: 'Lake Barrington', to: '/lake-barrington-deck.html' },
                  { label: 'All Areas We Serve', to: '/areas-we-serve/' },
                ].map((area) => (
                  <li key={area.to} className="flex items-center gap-2">
                    <Check size={14} className="text-gold shrink-0" aria-hidden="true" />
                    <Link to={area.to} className="hover:text-gold transition-colors">
                      {area.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-white/10 text-sm text-white/70">
                Planning a larger structural addition or floorplan change alongside your wet area? Explore our{' '}
                <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                  Home Building &amp; Extensions service
                </Link>
                .
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Bathroom Renovation Services */}
      <section className="py-20 bg-darkgray border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              What We Deliver
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Complete Carpentry &amp; Trade Coordination for Devonport Bathrooms
            </h2>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              Every bathroom project has different structural and plumbing realities. Here is how Aubreys Building structures our bathroom renovations in Devonport and surrounding towns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {scopeItems.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-4 hover:border-gold/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-[2px] bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-base text-white/75 leading-relaxed">{item.body}</p>
                </article>
              )
            })}
          </div>

          {/* Sub-section: Tasmanian Climate & Wet-Area Considerations */}
          <div className="mt-14 bg-[#111] border border-white/10 p-8 md:p-10 rounded-[2px] grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Designed for Tasmanian Moisture, Cold Mornings &amp; Everyday Wear
              </h3>
              <p className="text-base text-white/75 leading-relaxed">
                Between Bass Strait coastal dampness in Devonport and frosty inland mornings around Sheffield and Latrobe, poorly ventilated bathrooms quickly show peeling paint, swollen trim, and mould along silicone joints. During planning, we factor in framing clearances for effective exhaust ducting, solid timber nogging for heated towel rails and grab rails, and durable door and jamb clearances that keep moisture where it belongs.
              </p>
              <p className="text-base text-white/75 leading-relaxed">
                Where structural alterations, wall removals, or plumbing relocations require building surveying or council permits in Tasmania, we identify those requirements up front and coordinate with draftsmen and licensed trades so compliance is handled properly from day one.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group bg-gold text-charcoal px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 inline-flex items-center gap-3 rounded-[2px] whitespace-nowrap"
              >
                <span>Discuss Your Bathroom</span>
                <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-1.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Renovation Process */}
      <section className="py-20 bg-charcoal border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              How We Work
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Our 5-Stage Bathroom Renovation Process
            </h2>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              We follow one straightforward philosophy—Plan, Start, Finish, and we worry about the in between—so your household is never left guessing what happens next.
            </p>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((item) => (
              <li
                key={item.step}
                className="bg-darkgray border border-white/10 p-7 rounded-[2px] space-y-3"
              >
                <span className="text-3xl font-black text-gold/70 font-mono block">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm md:text-base text-white/75 leading-relaxed">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 4: Genuine Local Experience & Internal Links to Surrounding Builds */}
      <section className="py-20 bg-darkgray">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
              Proven Tasmanian Craftsmanship
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Real Local Projects Across Sheffield, Lake Barrington &amp; the North West Coast
            </h2>
            <p className="text-base md:text-lg text-white/75 leading-relaxed">
              While dedicated before-and-after bathroom photography is currently being added to our gallery, our recent residential builds demonstrate the framing precision, wet-area preparation, and finish standards we bring to every Devonport bathroom renovation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/back-entrance-1.jpg"
                alt="Sheffield renovation with interior laundry, powder room WC cavity slider framing, and timber gazebo"
                width={1024}
                height={770}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    Sheffield, Tasmania
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    Laundry, Powder Room &amp; Living Renovation
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Transformed an unused rear entrance into a practical living zone with a modern laundry and WC accessed via heavy-duty cavity sliders, paired with Tasmanian Oak weatherboards and an onsite timber-truss gazebo.
                  </p>
                </div>
                <Link
                  to="/back-entrance-renovation.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>View Sheffield Renovation Case Study</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/pergola-1.jpg"
                alt="North West Coast treated pine pergola anchored cleanly to red brick masonry home"
                width={1024}
                height={768}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    North West Coast, Tasmania
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    Structural Masonry &amp; Timber Upgrade
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Precision removal of a deteriorated structure and installation of clean H3/H4 treated pine framing anchored into solid red brick masonry—the same careful structural standard we apply when renovating classic North West brick homes.
                  </p>
                </div>
                <Link
                  to="/pergola-replacement.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>View North West Coast Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-charcoal border border-white/10 rounded-[2px] overflow-hidden flex flex-col">
              <img
                src="/images/lake-barrington-1.jpg"
                alt="Custom Select Grade Jarrah hardwood deck and balustrade overlooking Lake Barrington"
                width={1024}
                height={770}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                    Lake Barrington, Tasmania
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    Weather-Resilient Timber Craftsmanship
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Select-grade Jarrah hardwood decking with F7 treated substructure and 316 marine stainless fasteners, engineered for alpine moisture and seasonal movement.
                  </p>
                </div>
                <Link
                  to="/lake-barrington-deck.html"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                >
                  <span>View Lake Barrington Build</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm text-white/75">
            <p>
              Also planning a home extension, wall reconfiguration, or outdoor deck? See our{' '}
              <Link to="/home-building/" className="text-gold underline hover:text-white transition-colors">
                Home Building Devonport
              </Link>{' '}
              page or return to the{' '}
              <Link to="/" className="text-gold underline hover:text-white transition-colors">
                Aubreys Building homepage
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </ServicePageLayout>
  )
}

export default BathroomRenovations
