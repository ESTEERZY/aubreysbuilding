import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const serviceLinks = [
    { name: 'Bathroom Renovations', to: '/bathroom-renovations/' },
    { name: 'Home Building', to: '/home-building/' },
    { name: 'Areas We Serve', to: '/areas-we-serve/' },
  ]

  const sectionLinks = [
    { name: 'Portfolio', href: '#portfolio', homeOnly: true },
    { name: 'Specialties', href: '#features', homeOnly: true },
    { name: 'FAQ', href: '#faq', homeOnly: false },
  ]

  const handleSectionNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    homeOnly: boolean
  ) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)

    if (element && (isHome || !homeOnly)) {
      element.scrollIntoView({ behavior: 'smooth' })
      return
    }

    navigate('/', { state: { scrollToSection: targetId } })
  }

  const isRouteActive = (to: string) => {
    const cleanCurrent = location.pathname.replace(/\/+$/, '') || '/'
    const cleanTarget = to.replace(/\/+$/, '') || '/'
    if (cleanTarget === '/areas-we-serve') {
      return cleanCurrent === '/areas-we-serve' || cleanCurrent.startsWith('/areas-we-serve/')
    }
    return cleanCurrent === cleanTarget
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/85 backdrop-blur-md border-b border-white/10 shadow-sm">
      <nav aria-label="Primary" className="container mx-auto px-6 lg:px-12 py-4 lg:py-5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl sm:text-2xl font-black tracking-[-0.08em] text-white uppercase flex items-center gap-3 shrink-0"
          >
            <img src="/logo.svg" alt="Aubreys Building" width="32" height="32" className="h-8 w-auto" />
            <span>
              Aubreys <span className="text-gold">Building</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-7 xl:space-x-9">
            {serviceLinks.map((link) => {
              const active = isRouteActive(link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`transition-colors duration-300 text-xs xl:text-sm font-bold tracking-widest uppercase relative group whitespace-nowrap ${
                    active ? 'text-gold' : 'text-white/85 hover:text-gold'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-gold transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  ></span>
                </Link>
              )
            })}

            {sectionLinks.map((link) => (
              <a
                key={link.name}
                href={isHome || !link.homeOnly ? link.href : `/${link.href}`}
                onClick={(e) => handleSectionNav(e, link.href, link.homeOnly)}
                className="text-white/80 hover:text-gold transition-colors duration-300 text-xs xl:text-sm font-bold tracking-widest uppercase relative group whitespace-nowrap"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => handleSectionNav(e, '#contact', false)}
              className="bg-white/5 text-white border border-white/10 px-6 xl:px-8 py-3 text-xs xl:text-sm font-bold tracking-widest uppercase hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-300 inline-flex items-center gap-2 rounded-[2px] whitespace-nowrap"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2 -mr-2"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-6 pb-6 border-t border-white/10 pt-6 animate-fade-in">
            <div className="flex flex-col space-y-5">
              {serviceLinks.map((link) => {
                const active = isRouteActive(link.to)
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`transition-colors duration-300 text-lg font-bold uppercase tracking-widest ${
                      active ? 'text-gold' : 'text-white/90 hover:text-gold'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              })}
              {sectionLinks.map((link) => (
                <a
                  key={link.name}
                  href={isHome || !link.homeOnly ? link.href : `/${link.href}`}
                  onClick={(e) => {
                    setIsMenuOpen(false)
                    handleSectionNav(e, link.href, link.homeOnly)
                  }}
                  className="text-white/80 hover:text-gold transition-colors duration-300 text-lg font-bold uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-transparent text-gold border border-gold/50 shadow-[0_0_15px_rgba(197,160,89,0.3)] px-8 py-4 text-base font-bold tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-300 inline-flex items-center justify-center gap-2 mt-4 rounded-[2px] whitespace-nowrap"
                onClick={(e) => {
                  setIsMenuOpen(false)
                  handleSectionNav(e, '#contact', false)
                }}
              >
                Start a Project
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
