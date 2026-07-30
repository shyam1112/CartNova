import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleContext'
import logo from '../assets/logo-white.png'
import './Footer.css'

const SERVICE_LINKS = {
  en: ['Shopify Development', 'Theme Design', 'Custom Apps', 'Shopify Plus', 'Checkout Extensions', 'Store Migration'],
  no: [
    'Shopify-utvikling',
    'Temadesign',
    'Skreddersydde apper',
    'Shopify Plus',
    'Checkout-utvidelser',
    'Butikkmigrering',
  ],
}

const COPY = {
  en: {
    ctaTitle: 'Have a Shopify project in mind?',
    ctaText: "Tell us what you're building — we'll reply with a plan, timeline, and quote within one business day.",
    ctaButton: 'Get a Free Consultation',
    brandText:
      'A dedicated Shopify solutions partner — from custom storefronts and app development to Shopify Plus migrations and checkout customization.',
    servicesHeading: 'Services',
    companyHeading: 'Company',
    companyLinks: { about: 'About Us', portfolio: 'Portfolio', services: 'Services', contact: 'Contact' },
    touchHeading: 'Get in touch',
    sendMessage: 'Send us a message →',
    availability: 'Remote-first & globally available',
    hours: 'Mon–Sat, 9am–7pm IST',
    rights: 'All rights reserved.',
    tagline: 'Built for Shopify merchants, by Shopify experts.',
  },
  no: {
    ctaTitle: 'Har du et Shopify-prosjekt i tankene?',
    ctaText: 'Fortell oss hva du bygger — vi svarer med en plan, tidslinje og pristilbud innen én virkedag.',
    ctaButton: 'Få en gratis konsultasjon',
    brandText:
      'En dedikert Shopify-samarbeidspartner — fra skreddersydde nettbutikker og apputvikling til Shopify Plus-migreringer og checkout-tilpasning.',
    servicesHeading: 'Tjenester',
    companyHeading: 'Selskap',
    companyLinks: { about: 'Om oss', portfolio: 'Portefølje', services: 'Tjenester', contact: 'Kontakt' },
    touchHeading: 'Ta kontakt',
    sendMessage: 'Send oss en melding →',
    availability: 'Remote-first & tilgjengelig globalt',
    hours: 'Man–lør, 9–19 (IST)',
    rights: 'Med enerett.',
    tagline: 'Bygget for Shopify-forhandlere, av Shopify-eksperter.',
  },
}

export default function Footer() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const serviceLinks = SERVICE_LINKS[locale]
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__cta">
        <div>
          <h2>{copy.ctaTitle}</h2>
          <p>{copy.ctaText}</p>
        </div>
        <Link to="/contact" className="btn btn-primary btn-lg">
          {copy.ctaButton}
        </Link>
      </div>

      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <img src={logo} alt="Cartnova" className="footer__logo-img" />
          </Link>
          <p>{copy.brandText}</p>
        </div>

        <div className="footer__col">
          <h4>{copy.servicesHeading}</h4>
          <ul>
            {serviceLinks.map((s) => (
              <li key={s}>
                <Link to="/services">{s}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>{copy.companyHeading}</h4>
          <ul>
            <li><Link to="/about">{copy.companyLinks.about}</Link></li>
            <li><Link to="/portfolio">{copy.companyLinks.portfolio}</Link></li>
            <li><Link to="/services">{copy.companyLinks.services}</Link></li>
            <li><Link to="/contact">{copy.companyLinks.contact}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>{copy.touchHeading}</h4>
          <ul>
            <li>
              <Link to="/contact">{copy.sendMessage}</Link>
            </li>
            <li className="footer__muted">{copy.availability}</li>
            <li className="footer__muted">{copy.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} Cartnova. {copy.rights}</p>
        <p>{copy.tagline}</p>
      </div>
    </footer>
  )
}
