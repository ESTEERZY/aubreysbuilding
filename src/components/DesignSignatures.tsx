import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'

const DesignSignatures = () => {
  const signatures = [
    {
      image: '/images/back-entrance-1.jpg',
      title: 'Custom Gazebos & Pergolas',
      to: '/back-entrance-renovation.html',
      location: 'Sheffield, Tasmania',
    },
    {
      image: '/images/lake-barrington-1.jpg',
      title: 'Decks & Patios',
      to: '/lake-barrington-deck.html',
      location: 'Lake Barrington, Tasmania',
    },
    {
      image: '/images/pergola-1.jpg',
      title: 'Structural Upgrades & Cladding',
      to: '/pergola-replacement.html',
      location: 'North West Coast, Tasmania',
    },
  ]

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  }

  return (
    <section id="features" className="py-24 bg-charcoal relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="text-gold text-xs font-bold tracking-[0.25em] uppercase block">
            Builders Devonport &amp; North West Tasmania
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-white leading-tight">
            Core Building <span className="text-gold">Services</span>
          </h2>
          <p className="text-base md:text-lg text-white/70">
            Practical bathroom renovations, custom new home builds, extensions, and outdoor carpentry led directly by licensed builder Jacob Aubrey Ray Steers.
          </p>
        </motion.div>

        {/* Featured First Service: Bathroom Renovations */}
        <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 bg-darkgray border border-white/10 rounded-[2px]">
          <figure className="lg:col-span-6 space-y-2.5">
            <div className="overflow-hidden rounded-[2px] border border-white/10 bg-[#0c0c0c]">
              <img
                src="/images/bathroom-renovation-before-after.webp"
                alt="Before and after bathroom renovation transformation showing modern floating timber vanity, frameless shower screen, and wall-to-floor tiling"
                width={1536}
                height={1024}
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="text-xs text-white/55 italic">
              AI-generated renovation concept — for illustration only.
            </figcaption>
          </figure>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold tracking-[0.22em] text-gold uppercase block">
              Devonport &amp; North West Tasmania
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Bathroom Renovations Devonport
            </h3>
            <p className="text-base text-white/75 leading-relaxed">
              We build bathrooms properly from the structure out—checking wet-area subfloor joists, reframing out-of-plumb walls, fitting cavity sliders where space is tight, and coordinating licensed plumbers, electricians, waterproofers, and tilers through to handover.
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Check size={15} className="text-gold shrink-0" aria-hidden="true" />
                <span>Subfloor remediation &amp; square, level, plumb framing</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={15} className="text-gold shrink-0" aria-hidden="true" />
                <span>Layout adjustments, cavity sliders &amp; vanity wall backing</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={15} className="text-gold shrink-0" aria-hidden="true" />
                <span>Direct builder inspection and clear written quoting</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group bg-gold text-charcoal px-7 py-4 text-xs sm:text-sm font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 inline-flex items-center gap-2.5 rounded-[2px]"
              >
                <span>Request Bathroom Quote</span>
                <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/bathroom-renovations/"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.18em] text-gold hover:text-white uppercase transition-colors px-2 py-2"
              >
                <span>Explore Bathroom Renovations</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* Featured Second Service: Custom New Home Builds */}
        <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 bg-darkgray border border-white/10 rounded-[2px]">
          <div className="lg:col-span-6 space-y-6 lg:order-1 order-2">
            <span className="text-xs font-bold tracking-[0.22em] text-gold uppercase block">
              New Homes &amp; Structural Extensions
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Custom New Home Builds
            </h3>
            <p className="text-base text-white/75 leading-relaxed">
              Work directly with a local licensed builder from initial site walk to final walkthrough. We construct custom new residences, structural home extensions, Tasmanian Oak weatherboard exteriors, and architectural timber living spaces suited to Devonport and North West Tasmanian sites.
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Check size={15} className="text-gold shrink-0" aria-hidden="true" />
                <span>Custom new home framing, extensions &amp; floorplan reconfigurations</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={15} className="text-gold shrink-0" aria-hidden="true" />
                <span>Draftsman, engineering &amp; Tasmanian permit coordination</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={15} className="text-gold shrink-0" aria-hidden="true" />
                <span>Coastal &amp; alpine-grade materials with 316 stainless hardware</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/home-building/"
                className="group bg-white/5 border border-white/20 text-white px-7 py-4 text-xs sm:text-sm font-bold tracking-widest uppercase hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-300 inline-flex items-center gap-2.5 rounded-[2px]"
              >
                <span>Explore New Home Building</span>
                <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.18em] text-gold hover:text-white uppercase transition-colors px-2 py-2"
              >
                <span>Discuss Your Build</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-2 order-1">
            <div className="overflow-hidden rounded-[2px] border border-white/10 bg-[#0c0c0c]">
              <img
                src="/images/back-entrance-1.jpg"
                alt="Aubreys Building residential extension, Tasmanian Oak weatherboards, and onsite timber-truss build in Tasmania"
                width={1024}
                height={770}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </article>

        {/* Other Building Services & Completed Local Specialties */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-3 gap-8"
        >
          {signatures.map((item) => (
            <motion.div key={item.title} variants={cardVariants}>
              <Link
                to={item.to}
                className="group flex flex-col items-center text-center p-8 bg-white/5 border border-white/10 rounded-[2px] hover:-translate-y-2 hover:border-gold hover:shadow-[0_8px_40px_rgba(197,160,89,0.15)] transition-all duration-500 h-full"
              >
                <div className="w-full aspect-video mb-6 overflow-hidden rounded-[2px] border border-charcoal/10 group-hover:border-gold/50 transition-colors duration-500">
                  <img
                    src={item.image}
                    alt={`${item.title} in ${item.location}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase mb-2">
                  {item.location}
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-gold transition-colors duration-500">
                  {item.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Areas We Serve Strip */}
        <div className="p-8 bg-darkgray border border-white/10 rounded-[2px] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-bold tracking-[0.22em] text-gold uppercase block">
              Service Regions
            </span>
            <h3 className="text-2xl font-bold text-white">
              Local Builders Across Devonport, Latrobe, Sheffield, Ulverstone &amp; Port Sorell
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Explore local building guides, bathroom renovation details, and project examples for your town.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {[
              { name: 'Devonport', to: '/areas-we-serve/devonport/' },
              { name: 'Latrobe', to: '/areas-we-serve/latrobe/' },
              { name: 'Sheffield', to: '/areas-we-serve/sheffield/' },
              { name: 'Ulverstone', to: '/areas-we-serve/ulverstone/' },
              { name: 'Port Sorell', to: '/areas-we-serve/port-sorell/' },
            ].map((area) => (
              <Link
                key={area.to}
                to={area.to}
                className="px-4 py-2.5 text-xs font-bold tracking-[0.18em] uppercase border border-white/15 bg-white/[0.03] text-white/90 hover:border-gold hover:text-gold transition-colors rounded-[2px]"
              >
                {area.name}
              </Link>
            ))}
            <Link
              to="/areas-we-serve/"
              className="px-5 py-2.5 text-xs font-bold tracking-[0.18em] uppercase bg-gold text-charcoal hover:bg-white transition-colors rounded-[2px] inline-flex items-center gap-1.5"
            >
              <span>All Areas</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DesignSignatures
