
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const serviceLinks = [
  { name: 'Bathroom Renovations', to: '/bathroom-renovations/' },
  { name: 'Home Building', to: '/home-building/' },
]

const areaLinks = [
  { name: 'All Areas', to: '/areas-we-serve/' },
  { name: 'Devonport', to: '/areas-we-serve/devonport/' },
  { name: 'Latrobe', to: '/areas-we-serve/latrobe/' },
  { name: 'Sheffield', to: '/areas-we-serve/sheffield/' },
  { name: 'Ulverstone', to: '/areas-we-serve/ulverstone/' },
  { name: 'Port Sorell', to: '/areas-we-serve/port-sorell/' },
]

const sectionLinks = [
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Specialties', href: '#features' },
  { name: 'FAQ', href: '#faq' },
]

const cleanPath = (path: string) => path.replace(/\/+$/, '') || '/'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAreasOpen, setIsAreasOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const dropdownRef = useRef<HTMLDivElement>(null)

  const isHome = cleanPath(location.pathname) === '/'

  useEffect(() => {
    setIsMenuOpen(false)
    setIsAreasOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsAreasOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAreasOpen(false)
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const isRouteActive = (to: string) => {
    const current = cleanPath(location.pathname)
    const target = cleanPath(to)

    if (target === '/areas-we-serve') {
      return (
        current === target ||
        current.startsWith('/areas-we-serve/')
      )
    }

    return current === target
  }

  const handleSectionNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault()

    const id = href.replace('#', '')

    setIsMenuOpen(false)
    setIsAreasOpen(false)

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

  const navClass = (active = false) =>
    `text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.09em] whitespace-nowrap transition-colors duration-200 ${active
      ? 'text-gold'
      : 'text-white/85 hover:text-gold'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-charcoal/95 backdrop-blur-md shadow-sm">
      <nav
        aria-label="Primary"
        className="w-full mx-auto max-w-[1600px] px-4 sm:px-6 xl:px-8 2xl:px-12"
      >
        <div className="flex h-[76px] xl:h-[84px] items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex shrink-0 items-center gap-2 text-white uppercase font-black tracking-[-0.07em] text-lg xl:text-xl 2xl:text-2xl"
          >
            <img
              src="/logo.svg"
              alt=""
              width="32"
              height="32"
              className="h-8 w-auto shrink-0"
            />
            <span className="whitespace-nowrap">
              Aubreys <span className="text-gold">Building</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex min-w-0 items-center justify-end gap-4 2xl:gap-6">

            {serviceLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={
                  isRouteActive(link.to) ? 'page' : undefined
                }
                className={navClass(isRouteActive(link.to))}
              >
                {link.name}
              </Link>
            ))}

            {/* Areas dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsAreasOpen(prev => !prev)}
                aria-expanded={isAreasOpen}
                aria-haspopup="true"
                aria-controls="areas-dropdown"
                className={`${navClass(
                  isRouteActive('/areas-we-serve/')
                )} flex items-center gap-1`}
              >
                Areas We Serve
                <ChevronDown
                  size={14}
                  className={`transition-transform ${isAreasOpen ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {isAreasOpen && (
                <div
                  id="areas-dropdown"
                  className="absolute right-0 top-full mt-5 w-56 rounded-sm border border-white/10 bg-charcoal shadow-xl py-2"
                >
                  {areaLinks.map(link => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsAreasOpen(false)}
                      aria-current={
                        cleanPath(location.pathname) === cleanPath(link.to)
                          ? 'page'
                          : undefined
                      }
                      className={`block px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors hover:bg-white/10 hover:text-gold ${cleanPath(location.pathname) === cleanPath(link.to)
                        ? 'text-gold'
                        : 'text-white/85'
                        }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Secondary section navigation */}
            {sectionLinks.map(link => (
              <a
                key={link.name}
                href={`/${link.href}`}
                onClick={event =>
                  handleSectionNav(event, link.href)
                }
                className={navClass()}
              >
                {link.name}
              </a>
            ))}

            {/* Primary CTA */}
            <a
              href="/#contact"
              onClick={event =>
                handleSectionNav(event, '#contact')
              }
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[2px] border border-white/20 bg-white/5 px-4 2xl:px-6 py-3 text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.09em] text-white transition-all duration-200 hover:border-gold hover:bg-gold hover:text-charcoal"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile / tablet button */}
          <button
            type="button"
            className="xl:hidden shrink-0 p-2 text-white hover:text-gold"
            onClick={() =>
              setIsMenuOpen(prev => !prev)
            }
            aria-label={
              isMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={26} aria-hidden="true" />
            ) : (
              <Menu size={26} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile / tablet navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="xl:hidden max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 py-5"
          >
            <div className="flex flex-col gap-1">

              {serviceLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block py-3 text-sm font-bold uppercase tracking-wider ${isRouteActive(link.to)
                    ? 'text-gold'
                    : 'text-white/85 hover:text-gold'
                    }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="py-3">
                <span className="text-sm font-bold uppercase tracking-wider text-gold">
                  Areas We Serve
                </span>

                <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                  {areaLinks.map(link => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsMenuOpen(false)}
                      className="py-2 text-xs font-semibold uppercase tracking-wide text-white/75 hover:text-gold"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {sectionLinks.map(link => (
                <a
                  key={link.name}
                  href={`/${link.href}`}
                  onClick={event =>
                    handleSectionNav(event, link.href)
                  }
                  className="block py-3 text-sm font-bold uppercase tracking-wider text-white/85 hover:text-gold"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/#contact"
                onClick={event =>
                  handleSectionNav(event, '#contact')
                }
                className="mt-4 flex items-center justify-center rounded-[2px] border border-gold/50 px-5 py-4 text-sm font-bold uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-charcoal"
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