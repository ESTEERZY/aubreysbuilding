import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, MapPin, Phone, ShieldCheck, Check } from 'lucide-react'
import Header from './Header'
import Contact from './Contact'
import Footer from './Footer'
import { SEOHead } from './SEOHead'
import { CONFIRMED_LOCATIONS } from '../data/locationsData'
import { getAreasHubSchema } from '../utils/seoData'

const AreasWeServe = () => {
  const schema = getAreasHubSchema()

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-charcoal text-white font-sans selection:bg-gold selection:text-charcoal">
      <SEOHead pageKey="areas-we-serve" schema={schema} />
      <Header />

      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#0c0c0c] border-b border-white/10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent pointer-events-none" />

          <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-white/50">
                <li>
                  <Link to="/" className="hover:text-gold transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={14} className="text-gold/60" />
                </li>
                <li aria-current="page" className="text-gold">
                  Areas We Serve
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-px bg-gold" />
                <span className="text-gold text-xs font-bold tracking-[0.25em] uppercase">
                  North West Coast &amp; Cradle Coast Tasmania
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.06]">
                Areas We Serve Across <span className="text-gold">North West Tasmania</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl">
                Based in Sheffield (7306), licensed builder and master carpenter Jacob Aubrey Ray Steers delivers bathroom renovations, custom home building, extensions, hardwood decks, and structural carpentry across Devonport, Latrobe, Sheffield, Ulverstone, Lake Barrington, Burnie, and surrounding North West Tasmanian communities.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="group bg-gold text-charcoal px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 inline-flex items-center gap-3 rounded-[2px]"
                >
                  <span>Request a Local Consultation</span>
                  <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
                <a
                  href="tel:0476119012"
                  className="border border-white/20 text-white px-7 py-4 text-sm font-bold tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300 inline-flex items-center gap-2.5 rounded-[2px]"
                >
                  <Phone size={16} aria-hidden="true" className="text-gold" />
                  <span>Call 0476 119 012</span>
                </a>
              </div>

              <div className="pt-4 flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold tracking-[0.15em] uppercase text-white/60 border-t border-white/10">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={15} className="text-gold" aria-hidden="true" />
                  Direct Builder Consultation
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-gold" aria-hidden="true" />
                  Sheffield HQ (7306) · Serving the North West Coast
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Town Pages Grid */}
        <section className="py-20 bg-charcoal border-b border-white/10">
          <div className="container mx-auto px-6 lg:px-12 max-w-6xl space-y-12">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                Dedicated Location Guides
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Explore Local Building &amp; Renovation Guides by Town
              </h2>
              <p className="text-base md:text-lg text-white/75 leading-relaxed">
                Select your town below for local climate, housing, permitting, and project insights tailored to your area.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {CONFIRMED_LOCATIONS.map((loc) => (
                <article
                  key={loc.slug}
                  className="bg-darkgray border border-white/10 rounded-[2px] overflow-hidden flex flex-col hover:border-gold/50 transition-colors"
                >
                  <img
                    src={loc.image}
                    alt={loc.imageAlt}
                    width={1024}
                    height={770}
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover"
                  />
                  <div className="p-8 flex flex-col flex-grow justify-between space-y-5">
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold block">
                        {loc.regionTag}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">
                        {loc.name}, Tasmania
                      </h3>
                      <p className="text-sm md:text-base text-white/75 leading-relaxed">
                        {loc.summary}
                      </p>
                    </div>
                    <Link
                      to={loc.to}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors pt-2"
                    >
                      <span>View {loc.name} Building &amp; Renovations</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Core Services & Additional Confirmed Coverage */}
        <section className="py-20 bg-darkgray border-b border-white/10">
          <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                  Core Services Across Every Region
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Connecting Our Services to Your Local Build
                </h2>
                <p className="text-base text-white/75 leading-relaxed">
                  Whether your project is along the coastal strip in Devonport and Ulverstone or inland in Latrobe, Sheffield, and Lake Barrington, every job starts with a personal site walk by Jacob Aubrey Ray Steers.
                </p>

                <div className="grid sm:grid-cols-2 gap-6 pt-2">
                  <Link
                    to="/bathroom-renovations/"
                    className="group p-6 bg-charcoal border border-white/10 rounded-[2px] hover:border-gold/50 transition-colors space-y-3"
                  >
                    <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors">
                      Bathroom Renovations
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Subfloor remediation, wall reframing, cavity sliders, and licensed wet-area trade coordination.
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold">
                      <span>Explore Service</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>

                  <Link
                    to="/home-building/"
                    className="group p-6 bg-charcoal border border-white/10 rounded-[2px] hover:border-gold/50 transition-colors space-y-3"
                  >
                    <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors">
                      Home Building &amp; Extensions
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Custom homes, structural extensions, weatherboards, Jarrah decks, and onsite timber-truss gazebos.
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold">
                      <span>Explore Service</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-5 bg-charcoal border border-white/10 p-8 rounded-[2px] space-y-5">
                <h3 className="text-xl font-bold text-white border-b border-white/10 pb-3">
                  Wider Regional Coverage &amp; Featured Builds
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Alongside our five core town pages, Aubreys Building services surrounding Cradle Coast and North West Coast communities:
                </p>
                <ul className="space-y-2.5 text-sm text-white/85">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-gold shrink-0" aria-hidden="true" />
                    <span>
                      Lake Barrington &mdash;{' '}
                      <Link to="/lake-barrington-deck.html" className="text-gold underline hover:text-white">
                        Jarrah Deck Case Study
                      </Link>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-gold shrink-0" aria-hidden="true" />
                    <span>
                      Sheffield (7306) &mdash;{' '}
                      <Link to="/back-entrance-renovation.html" className="text-gold underline hover:text-white">
                        Living &amp; Gazebo Case Study
                      </Link>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-gold shrink-0" aria-hidden="true" />
                    <span>
                      North West Coast &mdash;{' '}
                      <Link to="/pergola-replacement.html" className="text-gold underline hover:text-white">
                        Pergola Replacement Case Study
                      </Link>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-gold shrink-0" aria-hidden="true" />
                    <span>Burnie &amp; Cradle Coast communities (by consultation)</span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-white/70 leading-relaxed">
                  <div className="text-white/90 font-bold uppercase tracking-[0.15em]">
                    Grouped Surrounding Localities
                  </div>
                  <p>
                    <strong className="text-white/90">Devonport &amp; Mersey Corridor:</strong> East Devonport, Spreyton, Don, Miandetta, Stony Rise, Ambleside, Quoiba, and Tugrah.
                  </p>
                  <p>
                    <strong className="text-white/90">Port Sorell &amp; Rubicon Coast:</strong> Shearwater, Hawley Beach, Wesley Vale, and Sassafras.
                  </p>
                  <p>
                    <strong className="text-white/90">Kentish &amp; Coastal Corridor:</strong> Railton, Forth, Turners Beach, and Penguin.
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors"
                  >
                    <span>Return to Homepage</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default AreasWeServe
