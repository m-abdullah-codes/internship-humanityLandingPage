import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup'
import { usePageReady } from '../hooks/usePageReady'
import { useReducedMotion } from '../hooks/useReducedMotion'

const navLinks = [
  { label: 'Home', hasDropdown: false },
  { label: 'About Us', hasDropdown: false },
  { label: 'Pages', hasDropdown: true },
  { label: 'Event', hasDropdown: false },
  { label: 'Contact', hasDropdown: false },
]

function Header() {
  const headerRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const isPageReady = usePageReady()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useGSAP(
    () => {
      const header = headerRef.current
      if (!header || !isPageReady) return

      if (!reducedMotion) {
        gsap.from('.header__logo', {
          y: -20,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power3.out',
          delay: 0.15,
        })

        gsap.from('.header__nav-link', {
          y: -12,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 0.35,
        })

        gsap.from('.header__donate', {
          scale: 0.85,
          autoAlpha: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
          delay: 0.65,
        })

        ScrollTrigger.create({
          start: 80,
          onUpdate: (self) => {
            header.classList.toggle('header--scrolled', self.scroll() > 80)
          },
        })
      }
    },
    { scope: headerRef, dependencies: [reducedMotion, isPageReady], revertOnUpdate: true }
  )

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header" ref={headerRef}>
      <div className="container header__inner">
        <a href="#" className="header__logo" onClick={closeMenu}>
          <img src="/logos-and-icons/Logo.png" alt="Humanity" />
        </a>

        <button
          type="button"
          className="header__menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="header__menu-bar" />
          <span className="header__menu-bar" />
          <span className="header__menu-bar" />
        </button>

        <div className={`header__actions${menuOpen ? ' header__actions--open' : ''}`}>
          <nav
            id="main-navigation"
            className="header__nav"
            aria-label="Main navigation"
          >
            {navLinks.map((link, index) => (
              <span key={link.label} className="header__nav-item">
                {index > 0 && (
                  <span className="header__nav-separator" aria-hidden="true" />
                )}
                <a href="#" className="header__nav-link" onClick={closeMenu}>
                  {link.label}
                  {link.hasDropdown && (
                    <svg
                      className="header__nav-chevron"
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="1 1 5 5 9 1" />
                    </svg>
                  )}
                </a>
              </span>
            ))}
          </nav>
          <a href="#" className="header__donate" onClick={closeMenu} data-magnetic>
            DONATE
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
