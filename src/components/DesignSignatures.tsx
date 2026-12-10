import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const DesignSignatures = () => {
  const primaryServices = [
    {
      title: 'Bathroom Renovations',
      locationTag: 'Devonport & North West Tasmania',
      description:
        'Structural wet-area framing, subfloor remediation, cavity slider access, and coordinated plumbing, waterproofing, and tiling built square, level, and plumb.',
      to: '/bathroom-renovations/',
      cta: 'Explore Bathroom Renovations',
      image: '/images/back-entrance-1.jpg',
      alt: 'Sheffield interior laundry and powder room renovation with cavity sliders by Aubreys Building',
    },
    {
      title: 'Home Building',
      locationTag: 'Devonport, Sheffield & Cradle Coast',
      description:
        'Custom residential homes, structural extensions, floorplan reconfigurations, Tasmanian Oak weatherboards, and hardwood outdoor structures delivered directly by Jacob Steers.',
      to: '/home-building/',
      cta: 'Explore Home Building',
      image: '/images/modern-residential.png',
      alt: 'Custom residential building and architectural timber carpentry by Aubreys Building',
    },
  ]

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

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
  }

  return (
    <section id="features" className="py-24 bg-charcoal relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 space-y-4"
        >
          <span className="text-gold text-xs font-bold tracking-[0.25em] uppercase block">
            Licensed Building &amp; Carpentry Services
          </span>
          <h2 className="text-5xl lg:text-6xl font-black tracking-tighter text-white leading-tight max-w-3xl mx-auto">
            Building <span className="text-gold">Specialties</span>
          </h2>
          <p className="text-base md:text-lg text-white/65 max-w-2xl mx-auto">
            Dedicated residential services across Devonport, Sheffield, Latrobe, Lake Barrington, and North West Coast Tasmania.
          </p>
        </motion.div>

        {/* Primary Dedicated Services */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {primaryServices.map((service) => (
            <Link
              key={service.to}
              to={service.to}
              className="group flex flex-col justify-between p-8 bg-darkgray border border-white/10 rounded-[2px] hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_8px_40px_rgba(197,160,89,0.15)] transition-all duration-500"
            >
              <div>
                <div className="w-full aspect-video mb-7 overflow-hidden rounded-[2px] border border-white/10 group-hover:border-gold/50 transition-colors duration-500">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <span className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase block mb-2">
                  {service.locationTag}
                </span>
                <h3 className="text-3xl font-bold tracking-tight text-white group-hover:text-gold transition-colors duration-300 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-white/70 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-gold group-hover:text-white uppercase transition-colors">
                <span>{service.cta}</span>
                <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>
            </Link>
          ))}
        </div>

        {/* 3-Column Specialty Grid linking to local project pages */}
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

        {/* Areas We Serve Hub & Town Links */}
        <div className="mt-12 p-8 bg-darkgray border border-white/10 rounded-[2px] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-bold tracking-[0.22em] text-gold uppercase block">
              North West Coast &amp; Cradle Coast Service Areas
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
