import { Link } from 'react-router-dom'
import { SERVICES, PLATFORM_SPOTLIGHT } from '../data/content'
import { useLocale } from '../i18n/LocaleContext'
import useReveal from '../hooks/useReveal'
import useSeo from '../hooks/useSeo'
import './Services.css'

const COPY = {
  en: {
    seoTitle: 'Shopify Development, Theme Design & Custom App Services',
    seoDescription:
      'Shopify development, custom theme design, custom apps, Shopify Plus builds, checkout extension development, and store migration services from Cartnova.',
    eyebrow: 'Services',
    title: 'Everything you need to run Shopify at its best',
    subtitle:
      'From first launch to Shopify Plus scale, Cartnova covers development, design, apps, checkout, migrations, and long-term support under one roof.',
    serviceLabel: 'Service',
    ctaTitle: 'Not sure which service you need?',
    ctaText: "Tell us about your store and goals — we'll recommend the right scope, no obligation.",
    ctaButton: 'Talk to Our Team',
  },
  no: {
    seoTitle: 'Shopify-utvikling, temadesign og skreddersydde apper',
    seoDescription:
      'Shopify-utvikling, skreddersydd temadesign, egne apper, Shopify Plus-løsninger, checkout-utvidelser og butikkmigrering fra Cartnova.',
    eyebrow: 'Tjenester',
    title: 'Alt du trenger for å drifte Shopify på sitt beste',
    subtitle:
      'Fra første lansering til Shopify Plus i stor skala — Cartnova dekker utvikling, design, apper, checkout, migreringer og langsiktig support under ett tak.',
    serviceLabel: 'Tjeneste',
    ctaTitle: 'Usikker på hvilken tjeneste du trenger?',
    ctaText: 'Fortell oss om butikken og målene dine — vi anbefaler riktig omfang, helt uforpliktende.',
    ctaButton: 'Snakk med teamet vårt',
  },
}

export default function Services() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const services = SERVICES[locale]
  const platform = PLATFORM_SPOTLIGHT[locale]

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/services',
    locale,
  })
  const [listRef, listVisible] = useReveal()
  const [platformRef, platformVisible] = useReveal()
  const [ctaRef, ctaVisible] = useReveal()

  return (
    <>
      <section className="page-hero">
        <div className="glow-blob page-hero__glow" />
        <div className="page-hero__grid" />
        <div className="container page-hero__inner">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div ref={listRef} className={`services-list stagger ${listVisible ? 'reveal-visible' : ''}`}>
            {services.map((s, i) => (
              <div key={s.slug} id={s.slug} className="service-row card">
                <div className="service-row__icon">{s.icon}</div>
                <div className="service-row__content">
                  <span className="tag">
                    {copy.serviceLabel} {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2>{s.title}</h2>
                  <p className="service-row__summary">{s.summary}</p>
                  <ul className="service-row__details">
                    {s.details.map((d) => (
                      <li key={d}>
                        <span className="service-row__check">✓</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={platformRef}
        className={`section section--tight reveal ${platformVisible ? 'reveal-visible' : ''}`}
      >
        <div className="container">
          <div className="platform-spotlight">
            <div className="platform-spotlight__glow" />
            <div className="platform-spotlight__content">
              <span className="eyebrow">{platform.eyebrow}</span>
              <h2>{platform.title}</h2>
              <p>{platform.subtitle}</p>
              <ul className="platform-spotlight__features">
                {platform.features.map((f) => (
                  <li key={f}>
                    <span className="service-row__check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary btn-lg">
                {platform.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section ref={ctaRef} className={`section section--tight cta-banner reveal ${ctaVisible ? 'reveal-visible' : ''}`}>
        <div className="container cta-banner__inner">
          <h2>{copy.ctaTitle}</h2>
          <p>{copy.ctaText}</p>
          <Link to="/contact" className="btn btn-primary btn-lg">
            {copy.ctaButton}
          </Link>
        </div>
      </section>
    </>
  )
}
