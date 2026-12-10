
import { useState, useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const serviceLinks = [
  { name: 'Bathroom Renovations', to: '/bathroom-renovations/' },
  { name: 'Home Building', to: '/home-building/' },
]

const sectionLinks = [
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Specialties', href: '#features' },
  { name: 'FAQ', href: '#faq' },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const isHome = location.pathname === '/'

  useEffect(() => {
    setIsMenuOpen(false)
    setIsServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleOutsideClick = (event: globalThis.MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsServicesOpen(false)
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleSectionNav = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault()

    const id = href.replace('#', '')
    setIsMenuOpen(false)
    setIsServicesOpen(false)

    if (isHome) {
      const element = document.getElementById(id)

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
        return
      }
    }

    navigate('/', {
      state: { scrollToSection: id },
    })
  }

  const isServiceActive = serviceLinks.some(
    link =>
      location.pathname.replace(/\/+$/, '') ===
      link.to.replace(/\/+$/, '')
  )

  const navClass =
    'text-xs xl:text-sm font-bold uppercase tracking-widest whitespace-nowrap text-white/85 hover:text-gold transition-colors duration-300'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-white/10 shadow-sm">
      <nav
        aria-label="Primary"
        className="w-full max-w-[1600px] mx-auto px-5 sm:px-6 lg:px-8 xl:px-12"
      >
        <div className="flex h-20 items-center justify-between gap-5">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 shrink-0 text-xl sm:text-2xl font-black tracking-[-0.08em] text-white uppercase"
          >
            <img
              src="/logo.svg"
              alt=""
              width="32"
              height="32"
              className="h-8 w-auto"
            />
            <span className="whitespace-nowrap">
              Aubreys <span className="text-gold">Building</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-end gap-5 xl:gap-8">

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsServicesOpen(open => !open)}
                aria-expanded={isServicesOpen}
                aria-controls="services-dropdown"
                className={`flex items-center gap-2 text-xs xl:text-sm font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-300 ${isServiceActive
                    ? 'text-gold'
                    : 'text-white/85 hover:text-gold'
                  }`}
              >
                Services
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {isServicesOpen && (
                <div
                  id="services-dropdown"
                  className="absolute top-full left-0 mt-6 min-w-[240px] bg-charcoal border border-white/15 shadow-2xl py-2 rounded-[2px]"
                >
                  {serviceLinks.map(link => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsServicesOpen(false)}
                      aria-current={
                        location.pathname.replace(/\/+$/, '') ===
                          link.to.replace(/\/+$/, '')
                          ? 'page'
                          : undefined
                      }
                      className="block px-5 py-4 text-xs font-bold uppercase tracking-widest text-white/85 hover:text-gold hover:bg-white/10 transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Existing Homepage Sections */}
            {sectionLinks.map(link => (
              <a
                key={link.name}
                href={`/${link.href}`}
                onClick={event =>
                  handleSectionNav(event, link.href)
                }
                className={navClass}
              >
                {link.name}
              </a>
            ))}

            {/* CTA */}
            <a
              href="/#contact"
              onClick={event =>
                handleSectionNav(event, '#contact')
              }
              className="shrink-0 bg-white/5 text-white border border-white/15 px-5 xl:px-7 py-3 text-xs xl:text-sm font-bold tracking-widest uppercase hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-300 inline-flex items-center justify-center rounded-[2px] whitespace-nowrap"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(open => !open)}
            className="lg:hidden text-white p-2 shrink-0"
            aria-label={
              isMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={27} aria-hidden="true" />
            ) : (
              <Menu size={27} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-white/10 py-6"
          >
            <div className="flex flex-col gap-5">

              {/* Mobile Services Dropdown */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setIsServicesOpen(open => !open)
                  }
                  aria-expanded={isServicesOpen}
                  className="flex w-full items-center justify-between text-lg font-bold uppercase tracking-widest text-white/90"
                >
                  Services
                  <ChevronDown
                    size={19}
                    aria-hidden="true"
                    className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                {isServicesOpen && (
                  <div className="mt-4 ml-4 flex flex-col gap-4 border-l border-gold/40 pl-4">
                    {serviceLinks.map(link => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => {
                          setIsMenuOpen(false)
                          setIsServicesOpen(false)
                        }}
                        className="text-sm font-bold uppercase tracking-wider text-white/80 hover:text-gold"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {sectionLinks.map(link => (
                <a
                  key={link.name}
                  href={`/${link.href}`}
                  onClick={event =>
                    handleSectionNav(event, link.href)
                  }
                  className="text-lg font-bold uppercase tracking-widest text-white/85 hover:text-gold"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/#contact"
                onClick={event =>
                  handleSectionNav(event, '#contact')
                }
                className="mt-3 flex items-center justify-center border border-gold/50 px-6 py-4 text-sm font-bold uppercase tracking-widest text-gold hover:bg-gold hover:text-charcoal transition-colors rounded-[2px]"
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
