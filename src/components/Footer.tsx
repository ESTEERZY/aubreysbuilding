import { Facebook, Instagram, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Footer = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const quickLinks = [
    { name: 'Home', to: '/', sectionId: 'hero' },
    { name: 'About Us', to: '/#about', sectionId: 'about' },
    { name: 'Projects', to: '/#portfolio', sectionId: 'portfolio' },
    { name: 'FAQ', to: '/#faq', sectionId: 'faq' },
    { name: 'Contact', to: '/#contact', sectionId: 'contact' },
  ]

  const serviceLinks = [
    { name: 'Bathroom Renovations Devonport', to: '/bathroom-renovations/' },
    { name: 'Home Building & Extensions', to: '/home-building/' },
    { name: 'Areas We Serve (Hub)', to: '/areas-we-serve/' },
    { name: 'Devonport Builder', to: '/areas-we-serve/devonport/' },
    { name: 'Latrobe Builder', to: '/areas-we-serve/latrobe/' },
    { name: 'Sheffield Builder (7306)', to: '/areas-we-serve/sheffield/' },
    { name: 'Ulverstone Builder', to: '/areas-we-serve/ulverstone/' },
    { name: 'Port Sorell Builder', to: '/areas-we-serve/port-sorell/' },
  ]

  const handleQuickLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault()
    if (sectionId === 'hero') {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        navigate('/')
      }
      return
    }

    const existing = document.getElementById(sectionId)
    if (existing && (isHome || sectionId === 'contact' || sectionId === 'faq')) {
      existing.scrollIntoView({ behavior: 'smooth' })
      return
    }

    navigate('/', { state: { scrollToSection: sectionId } })
  }

  return (
    <footer className="bg-white text-charcoal border-t border-slate-200">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-10 mb-16">
          {/* Company Info */}
          <div className="space-y-6 lg:col-span-1">
            <h3 className="text-2xl font-black tracking-tighter uppercase text-charcoal flex items-center gap-3">
              Aubreys <span className="text-gold">Building</span>
            </h3>
            <p className="text-slate-600 font-medium leading-relaxed text-sm">
              Building quality since 2016. Licensed residential building and precision carpentry across Sheffield, Devonport, and North West Tasmania.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/aubreysbuilding"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aubreys Building on Facebook"
                className="w-12 h-12 bg-slate-100 border border-slate-200 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-500 rounded-[2px]"
              >
                <Facebook size={20} strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/aubreysbuilding"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aubreys Building Social Updates"
                className="w-12 h-12 bg-slate-100 border border-slate-200 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all duration-500 rounded-[2px]"
              >
                <Instagram size={20} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services & Builds */}
          <div>
            <h4 className="text-base font-black mb-6 uppercase tracking-[0.1em] text-charcoal">Services &amp; Builds</h4>
            <ul className="space-y-3 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-600 font-medium hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-black mb-6 uppercase tracking-[0.1em] text-charcoal">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.to}
                    onClick={(e) => handleQuickLink(e, link.sectionId)}
                    className="text-slate-600 font-medium hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-black mb-6 uppercase tracking-[0.1em] text-charcoal">Contact</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                <div>
                  <a href="tel:0476119012" className="text-slate-600 font-medium hover:text-gold transition-colors duration-300">
                    0476 119 012
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                <div>
                  <a href="mailto:jacob@aubreysbuilding.com.au" className="text-slate-600 font-medium hover:text-gold transition-colors duration-300 break-all">
                    jacob@aubreysbuilding.com.au
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                <div>
                  <p className="text-slate-600 font-medium">
                    Servicing Sheffield, Devonport, Latrobe &amp; North West Coast Tasmania
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-base font-black mb-6 uppercase tracking-[0.1em] text-charcoal">Hours</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                <div>
                  <p className="text-slate-600 font-medium leading-relaxed">
                    Mon – Fri: 7:00 AM – 5:00 PM<br/>
                    Sat: By Appointment Only<br/>
                    Sun: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-slate-500">
            <div>
              © {new Date().getFullYear()} Aubreys Building. All rights reserved.
            </div>
            <div className="flex gap-8">
              <Link to="/privacy-policy.html" className="hover:text-gold transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service.html" className="hover:text-gold transition-colors duration-300">
                Terms of Service
              </Link>
              <Link to="/sitemap.html" className="hover:text-gold transition-colors duration-300">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
