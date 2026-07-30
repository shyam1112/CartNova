import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleContext'
import logo from '../assets/logo-white.png'
import LanguageToggle from './LanguageToggle'
import './Navbar.css'

const LINKS = {
  en: [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ],
  no: [
    { to: '/', label: 'Hjem' },
    { to: '/services', label: 'Tjenester' },
    { to: '/portfolio', label: 'Portefølje' },
    { to: '/about', label: 'Om oss' },
    { to: '/contact', label: 'Kontakt' },
  ],
}

const COPY = {
  en: { cta: 'Start a Project', toggleMenu: 'Toggle menu' },
  no: { cta: 'Start et prosjekt', toggleMenu: 'Åpne meny' },
}

export default function Navbar() {
  const { locale } = useLocale()
  const links = LINKS[locale]
  const copy = COPY[locale]
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__logo" onClick={() => setOpen(false)}>
          <img src={logo} alt="Cartnova" className="navbar__logo-img" />
        </NavLink>

        <nav className="navbar__links navbar__links--desktop">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <LanguageToggle className="navbar__lang navbar__lang--desktop" />
          <NavLink to="/contact" className="btn btn-primary navbar__cta">
            {copy.cta}
          </NavLink>
          <button
            type="button"
            className={`navbar__toggle ${open ? 'is-open' : ''}`}
            aria-label={copy.toggleMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav className="navbar__mobile">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `navbar__mobile-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <LanguageToggle className="navbar__lang--mobile" />
        </nav>
      )}
    </header>
  )
}
