import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronRight, HelpCircle, Phone, MapPin, ShieldCheck } from 'lucide-react'
import Header from './Header'
import Contact from './Contact'
import Footer from './Footer'
import { SEOHead } from './SEOHead'
import { ServiceFAQ } from '../data/servicesData'

interface ServicePageLayoutProps {
  pageKey: 'bathroom-renovations' | 'home-building'
  schema: Array<Record<string, unknown>>
  eyebrow: string
  h1: ReactNode
  heroLead: string
  heroImage: string
  heroImageAlt: string
  primaryCtaLabel: string
  faqHeading: ReactNode
  faqIntro: string
  faqs: ServiceFAQ[]
  children: ReactNode
}

const ServicePageLayout = ({
  pageKey,
  schema,
  eyebrow,
  h1,
  heroLead,
  heroImage,
  heroImageAlt,
  primaryCtaLabel,
  faqHeading,
  faqIntro,
  faqs,
  children,
}: ServicePageLayoutProps) => {
  // Breadcrumb labels describe the page without repeating the decorative eyebrow or H1.
  const breadcrumbLabel = pageKey === 'bathroom-renovations'
    ? 'Bathroom Renovations'
    : 'Home Building'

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
            {/* Breadcrumb */}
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
                  {breadcrumbLabel}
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