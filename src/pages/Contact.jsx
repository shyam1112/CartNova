import { useEffect, useState } from 'react'
import { FAQS } from '../data/content'
import { FORMSPREE_ENDPOINT, PROJECT_TYPES, BUDGETS } from '../data/config'
import { useLocale } from '../i18n/LocaleContext'
import useReveal from '../hooks/useReveal'
import useSeo from '../hooks/useSeo'
import './Contact.css'

const COPY = {
  en: {
    seoTitle: 'Contact Us — Get a Free Shopify Consultation',
    seoDescription:
      'Get in touch with Cartnova for a free consultation on your Shopify development, migration, or custom app project.',
    eyebrow: 'Contact',
    title: "Let's talk about your Shopify project",
    subtitle: "Share a few details and we'll get back to you within one business day with next steps.",
    infoTitle: 'Get in touch',
    infoText:
      "Whether you need a full Shopify Plus build, a custom app, or help migrating your store, tell us about it and we'll follow up with a scoped plan.",
    reachLabel: 'How to reach us',
    reachValue: "Fill out the form — we'll reply straight to your email",
    availabilityLabel: 'Availability',
    availabilityValue: 'Mon–Sat, 9am–7pm IST',
    responseLabel: 'Response time',
    responseValue: 'Within 1 business day',
    successTitle: 'Message sent',
    successText: "Thanks for reaching out — we'll reply to your email within one business day.",
    nameLabel: 'Name',
    namePlaceholder: 'Jane Doe',
    emailLabel: 'Email',
    emailPlaceholder: 'jane@company.com',
    companyLabel: 'Company (optional)',
    companyPlaceholder: 'Company name',
    projectTypeLabel: 'Project type',
    budgetLabel: 'Budget',
    messageLabel: 'Project details',
    messagePlaceholder: 'Tell us about your store, timeline, and goals...',
    sending: 'Sending...',
    send: 'Send Message',
    genericError: 'Something went wrong sending your message. Please wait a moment and try again.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Common questions',
  },
  no: {
    seoTitle: 'Kontakt oss — Få en gratis Shopify-konsultasjon',
    seoDescription:
      'Ta kontakt med Cartnova for en gratis konsultasjon om ditt Shopify-utviklings-, migrerings- eller apputviklingsprosjekt.',
    eyebrow: 'Kontakt',
    title: 'La oss snakke om Shopify-prosjektet ditt',
    subtitle: 'Del noen detaljer, så tar vi kontakt med neste steg innen én virkedag.',
    infoTitle: 'Ta kontakt',
    infoText:
      'Enten du trenger en komplett Shopify Plus-løsning, en skreddersydd app eller hjelp til å migrere butikken din — fortell oss om det, så følger vi opp med en konkret plan.',
    reachLabel: 'Slik når du oss',
    reachValue: 'Fyll ut skjemaet — vi svarer direkte til e-posten din',
    availabilityLabel: 'Tilgjengelighet',
    availabilityValue: 'Man–lør, 9–19 (IST)',
    responseLabel: 'Svartid',
    responseValue: 'Innen 1 virkedag',
    successTitle: 'Melding sendt',
    successText: 'Takk for at du tok kontakt — vi svarer på e-posten din innen én virkedag.',
    nameLabel: 'Navn',
    namePlaceholder: 'Kari Nordmann',
    emailLabel: 'E-post',
    emailPlaceholder: 'kari@bedrift.no',
    companyLabel: 'Bedrift (valgfritt)',
    companyPlaceholder: 'Bedriftsnavn',
    projectTypeLabel: 'Prosjekttype',
    budgetLabel: 'Budsjett',
    messageLabel: 'Prosjektdetaljer',
    messagePlaceholder: 'Fortell oss om butikken din, tidslinje og mål...',
    sending: 'Sender...',
    send: 'Send melding',
    genericError: 'Noe gikk galt under sending av meldingen. Vennligst vent litt og prøv igjen.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Vanlige spørsmål',
  },
}

export default function Contact() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const projectTypes = PROJECT_TYPES[locale]
  const budgets = BUDGETS[locale]
  const faqs = FAQS[locale]

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/contact',
    locale,
  })

  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    company: '',
    projectType: projectTypes[0],
    budget: budgets[0],
    message: '',
  }))
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [formRef, formVisible] = useReveal()
  const [faqRef, faqVisible] = useReveal()

  useEffect(() => {
    setForm((f) => ({ ...f, projectType: projectTypes[0], budget: budgets[0] }))
  }, [locale])

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', company: '', projectType: projectTypes[0], budget: budgets[0], message: '' })
      } else {
        const data = await res.json().catch(() => null)
        const message = data?.errors?.map((err) => err.message).join(', ')
        setErrorMessage(message || copy.genericError)
        setStatus('error')
      }
    } catch {
      setErrorMessage(copy.genericError)
      setStatus('error')
    }
  }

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

      <section ref={formRef} className={`section contact-section reveal ${formVisible ? 'reveal-visible' : ''}`}>
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>{copy.infoTitle}</h2>
            <p>{copy.infoText}</p>

            <div className="contact-info__item">
              <span className="contact-info__label">{copy.reachLabel}</span>
              <span>{copy.reachValue}</span>
            </div>
            <div className="contact-info__item">
              <span className="contact-info__label">{copy.availabilityLabel}</span>
              <span>{copy.availabilityValue}</span>
            </div>
            <div className="contact-info__item">
              <span className="contact-info__label">{copy.responseLabel}</span>
              <span>{copy.responseValue}</span>
            </div>
          </div>

          <form className="contact-form card" onSubmit={handleSubmit}>
            {status === 'success' ? (
              <div className="contact-form__success">
                <h3>{copy.successTitle}</h3>
                <p>{copy.successText}</p>
              </div>
            ) : (
              <>
                <div className="contact-form__row">
                  <label>
                    {copy.nameLabel}
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={update('name')}
                      placeholder={copy.namePlaceholder}
                    />
                  </label>
                  <label>
                    {copy.emailLabel}
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={update('email')}
                      placeholder={copy.emailPlaceholder}
                    />
                  </label>
                </div>

                <div className="contact-form__row">
                  <label>
                    {copy.companyLabel}
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={update('company')}
                      placeholder={copy.companyPlaceholder}
                    />
                  </label>
                  <label>
                    {copy.projectTypeLabel}
                    <select name="projectType" value={form.projectType} onChange={update('projectType')}>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label>
                  {copy.budgetLabel}
                  <select name="budget" value={form.budget} onChange={update('budget')}>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  {copy.messageLabel}
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={update('message')}
                    placeholder={copy.messagePlaceholder}
                  />
                </label>

                <input type="text" name="_gotcha" className="contact-form__honeypot" tabIndex="-1" autoComplete="off" />

                <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'submitting'}>
                  {status === 'submitting' ? copy.sending : copy.send}
                </button>

                {status === 'error' && <p className="contact-form__error">{errorMessage}</p>}
              </>
            )}
          </form>
        </div>
      </section>

      <section ref={faqRef} className={`section section--tight faq reveal ${faqVisible ? 'reveal-visible' : ''}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.faqEyebrow}</span>
            <h2>{copy.faqTitle}</h2>
          </div>
          <div className={`faq-list stagger ${faqVisible ? 'reveal-visible' : ''}`}>
            {faqs.map((f) => (
              <details key={f.q} className="faq-item card">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
