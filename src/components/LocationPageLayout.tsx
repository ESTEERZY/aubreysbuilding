import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import Header from './Header'
import Contact from './Contact'
import Footer from './Footer'
import { SEOHead } from './SEOHead'
import { ServiceFAQ } from '../data/servicesData'
import { PAGES_SEO } from '../utils/seoData'

interface LocationPageLayoutProps {
  pageKey: keyof typeof PAGES_SEO
  schema: Array<Record<string, unknown>>
  locationName: string
  eyebrow: string
  h1: ReactNode
  heroLead: string
  heroImage: string
  heroImageAlt: string
  heroCaption: string
  faqHeading: ReactNode
  faqIntro: string
  faqs: ServiceFAQ[]
  children: ReactNode
}

const LocationPageLayout = ({
  pageKey,
  schema,
  locationName,
  eyebrow,
  h1,
  heroLead,
  heroImage,
  heroImageAlt,
  heroCaption,
  faqHeading,
  faqIntro,
  faqs,
  children,
}: LocationPageLayoutProps) => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-charcoal text-white font-sans selection:bg-gold selection:text-charcoal">
      <SEOHead pageKey={pageKey} schema={schema} />
      <Header />

      <main>
        {/* Hero Banner */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#0c0c0c] border-b border-white/10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent pointer-events-none" />

          <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-6xl">
            {/* 3-level Breadcrumb */}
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
                <li>
                  <Link to="/areas-we-serve/" className="hover:text-gold transition-colors">
                    Areas We Serve
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight size={14} className="text-gold/60" />
                </li>
                <li aria-current="page" className="text-gold">
                  {locationName}
                </li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-3">
                  <span className="w-8 h-px bg-gold" />
                  <span className="text-gold text-xs font-bold tracking-[0.25em] uppercase">
                    {eyebrow}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.06]">
                  {h1}
                </h1>

                <p className="text-lg md:text-xl text-white/80 font-normal leading-relaxed max-w-2xl">
                  {heroLead}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="group bg-gold text-charcoal px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 inline-flex items-center gap-3 rounded-[2px]"
                  >
                    <span>Request a {locationName} Quote</span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="group-hover:translate-x-1.5 transition-transform duration-300"
                    />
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
                    Licensed Builder &amp; Master Carpenter
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} className="text-gold" aria-hidden="true" />
                    Based in Sheffield (7306) · Serving {locationName}, TAS
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="relative rounded-[2px] overflow-hidden border border-white/10 shadow-2xl bg-darkgray">
                  <img
                    src={heroImage}
                    alt={heroImageAlt}
                    width={1024}
                    height={770}
                    fetchPriority="high"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <figcaption className="px-5 py-3.5 text-xs text-white/65 border-t border-white/10 bg-[#111]">
                    {heroCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Location-Specific Main Content */}
        {children}

        {/* Direct Builder Consultation Band */}
        <section className="py-16 md:py-20 bg-darkgray border-t border-white/10">
          <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
            <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center bg-charcoal border border-white/10 p-8 md:p-10 rounded-[2px]">
              <div className="md:col-span-4 max-w-[260px] mx-auto w-full">
                <img
                  src="/images/director.jpg"
                  alt="Jacob Aubrey Ray Steers, Licensed Builder and Founder of Aubreys Building"
                  width={720}
                  height={960}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-top rounded-[2px] border border-white/10"
                />
              </div>
              <div className="md:col-span-8 space-y-4">
                <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase block">
                  Direct Builder Consultation
                </span>
                <h2 className="text-2xl md:text-4xl font-bold text-white">
                  Deal Directly With Jacob Aubrey Ray Steers in {locationName}
                </h2>
                <p className="text-base md:text-lg text-white/75 leading-relaxed">
                  Building quality since 2016 from our Sheffield workshop (7306), Aubreys Building brings hands-on licensed carpentry and multi-trade coordination to {locationName} and across North West Tasmania. Jacob inspects every site personally and stays on the build from initial framing to final handover.
                </p>
                <blockquote className="pl-4 border-l-2 border-gold/50 text-white/90 italic text-base">
                  “Square, Level &amp; Plumb. Plan - Start - Finish &amp; we worry about the in between.”
                </blockquote>
                <div className="pt-2 flex flex-wrap gap-6">
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-gold hover:text-white transition-colors"
                  >
                    <span>Book an Onsite Inspection</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                  <Link
                    to="/areas-we-serve/"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-white/75 hover:text-gold transition-colors"
                  >
                    <span>All Areas We Serve</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-white/75 hover:text-gold transition-colors"
                  >
                    <span>Homepage</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location FAQs */}
        <section id="faq" className="py-20 md:py-24 bg-[#0c0c0c] border-t border-white/10">
          <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
              <div className="inline-flex items-center gap-2 text-gold text-xs font-bold tracking-[0.25em] uppercase">
                <HelpCircle size={14} aria-hidden="true" />
                <span>Local Guidance · {locationName}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                {faqHeading}
              </h2>
              <p className="text-base md:text-lg text-white/65 leading-relaxed">
                {faqIntro}
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  open={index === 0}
                  className="group border border-white/10 rounded-[2px] bg-white/[0.02] overflow-hidden transition-colors duration-300 hover:border-gold/40"
                >
                  <summary className="list-none cursor-pointer w-full text-left px-6 md:px-8 py-5 md:py-6 flex justify-between items-center gap-4 text-lg md:text-xl font-bold text-white tracking-tight select-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-gold transition-transform duration-300 group-open:rotate-180 group-open:bg-gold/10 group-open:border-gold/30"
                    >
                      <ChevronDown size={18} />
                    </span>
                  </summary>
                  <div className="px-6 md:px-8 pb-6 md:pb-7 pt-2 text-base md:text-lg text-white/75 leading-relaxed border-t border-white/5">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default LocationPageLayout
