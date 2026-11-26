import { Link } from 'react-router-dom'
import { SERVICES, PROCESS, STATS, TESTIMONIALS, PORTFOLIO, PLATFORM_SPOTLIGHT, SALES_GROWTH, TEAMS } from '../data/content'
import { useLocale } from '../i18n/LocaleContext'
import useReveal from '../hooks/useReveal'
import useSeo from '../hooks/useSeo'
import CountUp from '../components/CountUp'
import './Home.css'

const BRANDS = ['Shopify', 'Shopify Plus', 'Liquid', 'Shopify Functions', 'Hydrogen', 'App Bridge']

const COPY = {
  en: {
    seoDescription:
      'Cartnova is a Shopify solutions agency — Shopify development, custom theme design, custom apps, Shopify Plus, checkout extensions, supplier database integrations, and store migrations.',
    eyebrow: 'Shopify Solutions Partner',
    titlePre: "We don't just build Shopify stores. We ",
    titleHighlight: 'grow your business',
    titlePost: '.',
    subtitle:
      "Cartnova designs and builds Shopify storefronts, custom apps, and Shopify Plus solutions that turn more visitors into customers and bring in more sales, month after month.",
    ctaPrimary: 'Get a Free Consultation',
    ctaGhost: 'View Our Work',
    builtWith: 'Built with',
    servicesEyebrow: 'What we do',
    servicesTitle: 'End-to-end Shopify expertise',
    servicesText: 'From first line of code to checkout customization, we cover every layer of the Shopify stack.',
    servicesLink: 'See all services →',
    processEyebrow: 'How we work',
    processTitle: 'A process built for predictable launches',
    processText: 'No surprise timelines, no scope creep — just a clear path from kickoff to go-live.',
    portfolioEyebrow: 'Selected work',
    portfolioTitle: 'Real merchants, real results',
    liveClient: 'Live Client',
    visitSite: 'Visit live site ↗',
    portfolioLink: 'View full portfolio →',
    testimonialsEyebrow: 'Client feedback',
    testimonialsTitle: 'Trusted by growing Shopify merchants',
  },
  no: {
    seoDescription:
      'Cartnova er et Shopify-byrå — Shopify-utvikling, skreddersydd temadesign, egne apper, Shopify Plus, checkout-utvidelser, leverandørdatabaser og butikkmigreringer.',
    eyebrow: 'Shopify-samarbeidspartner',
    titlePre: 'Vi bygger ikke bare Shopify-butikker. Vi ',
    titleHighlight: 'får bedriften din til å vokse',
    titlePost: '.',
    subtitle:
      'Cartnova designer og bygger Shopify-nettbutikker, skreddersydde apper og Shopify Plus-løsninger som gjør flere besøkende til kunder og gir mer salg, måned etter måned.',
    ctaPrimary: 'Få en gratis konsultasjon',
    ctaGhost: 'Se arbeidet vårt',
    builtWith: 'Bygget med',
    servicesEyebrow: 'Hva vi gjør',
    servicesTitle: 'Helhetlig Shopify-ekspertise',
    servicesText: 'Fra første linje kode til tilpasning av checkout — vi dekker hvert lag av Shopify-stacken.',
    servicesLink: 'Se alle tjenester →',
    processEyebrow: 'Slik jobber vi',
    processTitle: 'En prosess bygget for forutsigbare lanseringer',
    processText: 'Ingen overraskelser i tidslinjen, ingen scope creep — bare en tydelig vei fra oppstart til lansering.',
    portfolioEyebrow: 'Utvalgte prosjekter',
    portfolioTitle: 'Ekte forhandlere, ekte resultater',
    liveClient: 'Aktiv kunde',
    visitSite: 'Besøk nettsiden ↗',
    portfolioLink: 'Se hele porteføljen →',
    testimonialsEyebrow: 'Tilbakemeldinger fra kunder',
    testimonialsTitle: 'Tillit fra voksende Shopify-forhandlere',
  },
}

export default function Home() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const services = SERVICES[locale]
  const process = PROCESS[locale]
  const stats = STATS[locale]
  const testimonials = TESTIMONIALS[locale]
  const portfolio = PORTFOLIO[locale]
  const platform = PLATFORM_SPOTLIGHT[locale]
  const growth = SALES_GROWTH[locale]
  const teams = TEAMS[locale]

  useSeo({
    description: copy.seoDescription,
    path: '/',
    locale,
  })
  const [statsRef, statsVisible] = useReveal()
  const [servicesRef, servicesVisible] = useReveal()
  const [growthRef, growthVisible] = useReveal()
  const [teamsRef, teamsVisible] = useReveal()
  const [platformRef, platformVisible] = useReveal()
  const [processRef, processVisible] = useReveal()
  const [portfolioRef, portfolioVisible] = useReveal()
  const [testimonialsRef, testimonialsVisible] = useReveal()

  return (
    <>
      <section className="hero">
        <div className="glow-blob hero__glow" />
        <div className="hero__grid" />
        <div className="container hero__inner">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1 className="hero__title">
            {copy.titlePre}
            <span className="text-green">{copy.titleHighlight}</span>
            {copy.titlePost}
          </h1>
          <p className="hero__subtitle">{copy.subtitle}</p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">
              {copy.ctaPrimary}
            </Link>
            <Link to="/portfolio" className="btn btn-ghost btn-lg">
              {copy.ctaGhost}
            </Link>
          </div>
          <div className="hero__brands">
            <span>{copy.builtWith}</span>
            <ul>
              {BRANDS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section ref={statsRef} className={`section section--tight stats reveal ${statsVisible ? 'reveal-visible' : ''}`}>
        <div className={`container stats__grid stagger ${statsVisible ? 'reveal-visible' : ''}`}>
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <div className="stats__value">
                <CountUp value={s.value} />
              </div>
              <div className="stats__label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section ref={servicesRef} className={`section reveal ${servicesVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.servicesEyebrow}</span>
            <h2>{copy.servicesTitle}</h2>
            <p>{copy.servicesText}</p>
          </div>
          <div className={`services-grid stagger ${servicesVisible ? 'reveal-visible' : ''}`}>
            {services.slice(0, 6).map((s) => (
              <Link to="/services" key={s.slug} className="service-card card">
                <div className="service-card__icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </Link>
            ))}
          </div>
          <div className="services-cta">
            <Link to="/services" className="btn btn-ghost">
              {copy.servicesLink}
            </Link>
          </div>
        </div>
      </section>

      <section ref={growthRef} className={`section growth reveal ${growthVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{growth.eyebrow}</span>
            <h2>{growth.title}</h2>
            <p>{growth.subtitle}</p>
          </div>
          <div className={`services-grid stagger ${growthVisible ? 'reveal-visible' : ''}`}>
            {growth.levers.map((l) => (
              <div key={l.title} className="service-card card growth-card">
                <div className="service-card__icon">{l.icon}</div>
                <h3>{l.title}</h3>
                <p>{l.description}</p>
                <span className="growth-card__outcome">↗ {l.outcome}</span>
              </div>
            ))}
          </div>
          <div className="growth-cta">
            <div>
              <h3>{growth.ctaTitle}</h3>
              <p>{growth.ctaText}</p>
            </div>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {growth.cta}
            </Link>
          </div>
        </div>
      </section>

      <section ref={teamsRef} className={`section teams reveal ${teamsVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head teams__head">
            <span className="eyebrow">{teams.eyebrow}</span>
            <h2>{teams.title}</h2>
            <p>{teams.subtitle}</p>
          </div>
          <div className={`teams__grid stagger ${teamsVisible ? 'reveal-visible' : ''}`}>
            {teams.teams.map((t) => (
              <div key={t.name} className="crew-card card">
                <div className="service-card__icon">{t.icon}</div>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <ul>
                  {t.points.map((pt) => (
                    <li key={pt}>
                      <span className="service-row__check">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="journey__title">{teams.journeyTitle}</h3>
          <ol className="journey">
            {teams.journey.map((j, i) => (
              <li key={j.title} className="journey__step">
                <span className="journey__num">{i + 1}</span>
                <strong>{j.title}</strong>
                <span>{j.text}</span>
              </li>
            ))}
          </ol>
          <div className="services-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">
              {teams.cta}
            </Link>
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

      <section ref={processRef} className={`section process reveal ${processVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.processEyebrow}</span>
            <h2>{copy.processTitle}</h2>
            <p>{copy.processText}</p>
          </div>
          <div className={`process-grid stagger ${processVisible ? 'reveal-visible' : ''}`}>
            {process.map((p) => (
              <div key={p.step} className="process-item">
                <div className="process-item__step">{p.step}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={portfolioRef} className={`section section--tight reveal ${portfolioVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.portfolioEyebrow}</span>
            <h2>{copy.portfolioTitle}</h2>
          </div>
          <div className={`portfolio-preview stagger ${portfolioVisible ? 'reveal-visible' : ''}`}>
            {portfolio.slice(0, 3).map((p) => (
              <div key={p.title} className="portfolio-card card">
                <div className="portfolio-card__thumb">
                  <span className="portfolio-card__initial">{p.title.charAt(0)}</span>
                  {p.live && <span className="portfolio-card__badge">{copy.liveClient}</span>}
                </div>
                <div className="portfolio-card__body">
                  <span className="tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="portfolio-card__link">
                      {copy.visitSite}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="services-cta">
            <Link to="/portfolio" className="btn btn-ghost">
              {copy.portfolioLink}
            </Link>
          </div>
        </div>
      </section>

      <section
        ref={testimonialsRef}
        className={`section testimonials reveal ${testimonialsVisible ? 'reveal-visible' : ''}`}
      >
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.testimonialsEyebrow}</span>
            <h2>{copy.testimonialsTitle}</h2>
          </div>
          <div className={`testimonials-grid stagger ${testimonialsVisible ? 'reveal-visible' : ''}`}>
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial-card card">
                <p className="testimonial-card__quote">“{t.quote}”</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">{t.name.charAt(0)}</div>
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
