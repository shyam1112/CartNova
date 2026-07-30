import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PORTFOLIO } from '../data/content'
import { useLocale } from '../i18n/LocaleContext'
import useReveal from '../hooks/useReveal'
import useSeo from '../hooks/useSeo'
import './Portfolio.css'

const ALL_LABEL = { en: 'All', no: 'Alle' }

const COPY = {
  en: {
    seoTitle: 'Portfolio — Shopify Projects & Case Studies',
    seoDescription:
      'Real Shopify projects delivered by Cartnova, including multi-supplier inventory sync, 200,000+ product catalog migrations, and custom Shopify Plus builds.',
    eyebrow: 'Portfolio',
    title: "Work we're proud to stand behind",
    subtitle:
      'A sample of Shopify projects across migrations, custom theme design, Shopify Plus builds, and checkout extension development.',
    liveClient: 'Live Client',
    visitSite: 'Visit live site ↗',
    ctaTitle: 'Want results like these for your store?',
    ctaText: "Share your goals and we'll map out how Cartnova can help you get there.",
    ctaButton: 'Start Your Project',
  },
  no: {
    seoTitle: 'Portefølje — Shopify-prosjekter og kundehistorier',
    seoDescription:
      'Ekte Shopify-prosjekter levert av Cartnova, inkludert synkronisering av flere leverandører, migrering av 200 000+ produkter og skreddersydde Shopify Plus-løsninger.',
    eyebrow: 'Portefølje',
    title: 'Arbeid vi er stolte av',
    subtitle:
      'Et utvalg Shopify-prosjekter innen migreringer, skreddersydd temadesign, Shopify Plus-løsninger og checkout-utvidelser.',
    liveClient: 'Aktiv kunde',
    visitSite: 'Besøk nettsiden ↗',
    ctaTitle: 'Vil du ha lignende resultater for din butikk?',
    ctaText: 'Del målene dine, så viser vi hvordan Cartnova kan hjelpe deg dit.',
    ctaButton: 'Start prosjektet ditt',
  },
}

export default function Portfolio() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const portfolio = PORTFOLIO[locale]
  const allLabel = ALL_LABEL[locale]
  const filters = useMemo(() => [allLabel, ...new Set(portfolio.map((p) => p.category))], [portfolio, allLabel])

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/portfolio',
    locale,
  })
  const [active, setActive] = useState(allLabel)
  const [gridRef, gridVisible] = useReveal()
  const [ctaRef, ctaVisible] = useReveal()

  useEffect(() => {
    setActive(allLabel)
  }, [allLabel])

  const filtered = useMemo(
    () => (active === allLabel ? portfolio : portfolio.filter((p) => p.category === active)),
    [active, portfolio, allLabel],
  )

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
          <div className="portfolio-filters">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`portfolio-filter ${active === f ? 'is-active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div ref={gridRef} className={`portfolio-grid stagger ${gridVisible ? 'reveal-visible' : ''}`}>
            {filtered.map((p) => (
              <div key={p.title} className="portfolio-tile card">
                <div className="portfolio-tile__thumb">
                  <span className="portfolio-tile__initial">{p.title.charAt(0)}</span>
                  {p.live && <span className="portfolio-tile__badge">{copy.liveClient}</span>}
                </div>
                <div className="portfolio-tile__body">
                  <div className="portfolio-tile__tags">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="portfolio-tile__link">
                      {copy.visitSite}
                    </a>
                  )}
                </div>
              </div>
            ))}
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
