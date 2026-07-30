import { Link } from 'react-router-dom'
import { STATS } from '../data/content'
import { useLocale } from '../i18n/LocaleContext'
import useReveal from '../hooks/useReveal'
import useSeo from '../hooks/useSeo'
import CountUp from '../components/CountUp'
import './About.css'

const VALUES = {
  en: [
    {
      title: 'Built for the long run',
      description: 'We architect stores and apps that stay maintainable as your catalog, traffic, and team grow.',
    },
    {
      title: 'No black boxes',
      description: 'Clean, documented Shopify code you own outright — no vendor lock-in, no mystery dependencies.',
    },
    {
      title: 'Commerce-first thinking',
      description: 'Every technical decision is weighed against conversion, speed, and the customer experience.',
    },
    {
      title: 'Direct communication',
      description: 'You work with the engineers building your store, not a rotating cast of account managers.',
    },
  ],
  no: [
    {
      title: 'Bygget for å vare',
      description: 'Vi bygger butikker og apper som forblir vedlikeholdbare etter hvert som katalogen, trafikken og teamet ditt vokser.',
    },
    {
      title: 'Ingen sorte bokser',
      description: 'Ren, dokumentert Shopify-kode du eier fullt ut — ingen leverandørbinding, ingen mystiske avhengigheter.',
    },
    {
      title: 'Handel først',
      description: 'Hver teknisk beslutning veies opp mot konvertering, hastighet og kundeopplevelsen.',
    },
    {
      title: 'Direkte kommunikasjon',
      description: 'Du jobber direkte med ingeniørene som bygger butikken din, ikke et skiftende lag av kundekontakter.',
    },
  ],
}

const TEAM = {
  en: [
    { name: 'Shopify Development', role: 'Storefronts, integrations & performance' },
    { name: 'Design & UX', role: 'Theme design & conversion-focused UI' },
    { name: 'App Engineering', role: 'Custom apps & checkout extensions' },
    { name: 'Migrations & QA', role: 'Data migration & release quality' },
    { name: 'SaaS & Platform Engineering', role: 'Custom SaaS products & customer platforms' },
  ],
  no: [
    { name: 'Shopify-utvikling', role: 'Nettbutikker, integrasjoner og ytelse' },
    { name: 'Design og UX', role: 'Temadesign og konverteringsfokusert UI' },
    { name: 'Apputvikling', role: 'Skreddersydde apper og checkout-utvidelser' },
    { name: 'Migrering og QA', role: 'Datamigrering og kvalitetssikring ved lansering' },
    { name: 'SaaS og plattformutvikling', role: 'Skreddersydde SaaS-produkter og kundeplattformer' },
  ],
}

const COPY = {
  en: {
    seoTitle: 'About Us — Shopify Solutions Partner',
    seoDescription:
      'Cartnova is a focused Shopify solutions agency specializing in Shopify development, theme design, custom apps, and Shopify Plus builds.',
    eyebrow: 'About Cartnova',
    title: 'A focused Shopify partner, not a jack-of-all-trades agency',
    subtitle:
      'Cartnova exists to do one thing well: build and grow Shopify stores. That focus means deeper expertise, fewer surprises, and solutions that hold up as your business scales.',
    storyEyebrow: 'Our story',
    storyTitle: 'Why we specialize only in Shopify',
    storyP1:
      'Too many merchants inherit stores built by generalist agencies stitching together incompatible plugins. Cartnova was started to fix that pattern — a team that lives inside the Shopify ecosystem daily, from Liquid and theme architecture to Shopify Functions and checkout extensibility.',
    storyP2:
      'Today we work with merchants ranging from fast-growing DTC brands to established retailers running Shopify Plus with complex supplier and inventory needs. The common thread: stores that need to be fast, reliable, and built to last.',
    valuesEyebrow: 'What we value',
    valuesTitle: 'Principles behind every project',
    teamEyebrow: "How we're organized",
    teamTitle: 'Specialists across the Shopify stack',
    teamSubtitle: 'Every project is staffed with the right specialists, not a single generalist stretched thin.',
    ctaTitle: "Let's build something that lasts",
    ctaText: "Tell us about your store — we'll come back with a clear scope and honest timeline.",
    ctaButton: 'Get in Touch',
  },
  no: {
    seoTitle: 'Om oss — Shopify-samarbeidspartner',
    seoDescription:
      'Cartnova er et fokusert Shopify-byrå som spesialiserer seg på Shopify-utvikling, temadesign, skreddersydde apper og Shopify Plus-løsninger.',
    eyebrow: 'Om Cartnova',
    title: 'En fokusert Shopify-partner, ikke et altmuligbyrå',
    subtitle:
      'Cartnova finnes for å gjøre én ting bra: bygge og vokse Shopify-butikker. Dette fokuset gir dypere ekspertise, færre overraskelser og løsninger som holder når virksomheten din skalerer.',
    storyEyebrow: 'Vår historie',
    storyTitle: 'Hvorfor vi kun spesialiserer oss på Shopify',
    storyP1:
      'For mange forhandlere arver butikker bygget av generalistbyråer som har limt sammen inkompatible plugins. Cartnova ble startet for å endre dette mønsteret — et team som lever og ånder i Shopify-økosystemet daglig, fra Liquid og temaarkitektur til Shopify Functions og checkout-utvidbarhet.',
    storyP2:
      'I dag jobber vi med alt fra raskt voksende DTC-merker til etablerte forhandlere som kjører Shopify Plus med komplekse leverandør- og lagerbehov. Fellesnevneren: butikker som må være raske, pålitelige og bygget for å vare.',
    valuesEyebrow: 'Det vi verdsetter',
    valuesTitle: 'Prinsippene bak hvert prosjekt',
    teamEyebrow: 'Slik er vi organisert',
    teamTitle: 'Spesialister på tvers av Shopify-stacken',
    teamSubtitle: 'Hvert prosjekt bemannes med de riktige spesialistene, ikke én generalist som strekker seg for tynt.',
    ctaTitle: 'La oss bygge noe som varer',
    ctaText: 'Fortell oss om butikken din — vi kommer tilbake med et tydelig omfang og en ærlig tidslinje.',
    ctaButton: 'Ta kontakt',
  },
}

export default function About() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const values = VALUES[locale]
  const team = TEAM[locale]
  const stats = STATS[locale]

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/about',
    locale,
  })
  const [storyRef, storyVisible] = useReveal()
  const [valuesRef, valuesVisible] = useReveal()
  const [teamRef, teamVisible] = useReveal()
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

      <section ref={storyRef} className={`section about-story reveal ${storyVisible ? 'reveal-visible' : ''}`}>
        <div className="container about-story__grid">
          <div>
            <span className="eyebrow">{copy.storyEyebrow}</span>
            <h2>{copy.storyTitle}</h2>
            <p>{copy.storyP1}</p>
            <p>{copy.storyP2}</p>
          </div>
          <div className="about-stats">
            {stats.map((s) => (
              <div key={s.label} className="about-stats__item card">
                <div className="stats__value">
                  <CountUp value={s.value} />
                </div>
                <div className="stats__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={valuesRef} className={`section section--tight values reveal ${valuesVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.valuesEyebrow}</span>
            <h2>{copy.valuesTitle}</h2>
          </div>
          <div className={`values-grid stagger ${valuesVisible ? 'reveal-visible' : ''}`}>
            {values.map((v) => (
              <div key={v.title} className="card values-card">
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={teamRef} className={`section team reveal ${teamVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.teamEyebrow}</span>
            <h2>{copy.teamTitle}</h2>
            <p>{copy.teamSubtitle}</p>
          </div>
          <div className={`team-grid stagger ${teamVisible ? 'reveal-visible' : ''}`}>
            {team.map((t) => (
              <div key={t.name} className="card team-card">
                <div className="team-card__avatar">{t.name.charAt(0)}</div>
                <h3>{t.name}</h3>
                <p>{t.role}</p>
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
