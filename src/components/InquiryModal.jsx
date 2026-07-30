import { useEffect, useState } from 'react'
import { FORMSPREE_ENDPOINT, PROJECT_TYPES } from '../data/config'
import { useLocale } from '../i18n/LocaleContext'
import './InquiryModal.css'

const SESSION_KEY = 'cartnova-inquiry-seen'
const AUTO_OPEN_DELAY = 5000

const COPY = {
  en: {
    fab: 'Get a Free Quote',
    close: 'Close',
    successTitle: 'Inquiry received',
    successText: "Thanks for reaching out — we'll reply to your email within one business day.",
    eyebrow: 'Free Consultation',
    title: 'Tell us about your Shopify project',
    subtitle: "Share a few quick details — we'll follow up with next steps within one business day.",
    nameLabel: 'Name',
    namePlaceholder: 'Jane Doe',
    emailLabel: 'Email',
    emailPlaceholder: 'jane@company.com',
    phoneLabel: 'Phone (optional)',
    phonePlaceholder: '+1 555 000 0000',
    projectTypeLabel: 'Project type',
    messageLabel: 'What are you looking to build? (optional)',
    messagePlaceholder: 'A quick note on your store and goals...',
    sending: 'Sending...',
    send: 'Send Inquiry',
    genericError: 'Something went wrong sending your inquiry. Please wait a moment and try again.',
  },
  no: {
    fab: 'Få et gratis tilbud',
    close: 'Lukk',
    successTitle: 'Forespørsel mottatt',
    successText: 'Takk for at du tok kontakt — vi svarer på e-posten din innen én virkedag.',
    eyebrow: 'Gratis konsultasjon',
    title: 'Fortell oss om Shopify-prosjektet ditt',
    subtitle: 'Del noen raske detaljer — vi følger opp med neste steg innen én virkedag.',
    nameLabel: 'Navn',
    namePlaceholder: 'Kari Nordmann',
    emailLabel: 'E-post',
    emailPlaceholder: 'kari@bedrift.no',
    phoneLabel: 'Telefon (valgfritt)',
    phonePlaceholder: '+47 400 00 000',
    projectTypeLabel: 'Prosjekttype',
    messageLabel: 'Hva ønsker du å bygge? (valgfritt)',
    messagePlaceholder: 'En kort beskrivelse av butikken og målene dine...',
    sending: 'Sender...',
    send: 'Send forespørsel',
    genericError: 'Noe gikk galt under sending av forespørselen. Vennligst vent litt og prøv igjen.',
  },
}

export default function InquiryModal() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const projectTypes = PROJECT_TYPES[locale]

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    projectType: projectTypes[0],
    message: '',
  }))
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    setForm((f) => ({ ...f, projectType: projectTypes[0] }))
  }, [locale])

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return undefined

    const timer = setTimeout(() => {
      setOpen(true)
      sessionStorage.setItem(SESSION_KEY, '1')
    }, AUTO_OPEN_DELAY)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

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
        setForm({ name: '', email: '', phone: '', projectType: projectTypes[0], message: '' })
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

  const openModal = () => {
    setStatus('idle')
    setOpen(true)
  }

  return (
    <>
      {!open && (
        <button type="button" className="inquiry-fab" onClick={openModal}>
          <span className="inquiry-fab__dot" />
          {copy.fab}
        </button>
      )}

      {open && (
        <div className="inquiry-overlay" onClick={() => setOpen(false)}>
          <div className="inquiry-modal card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="inquiry-modal__close" aria-label={copy.close} onClick={() => setOpen(false)}>
              ×
            </button>

            {status === 'success' ? (
              <div className="inquiry-modal__success">
                <div className="inquiry-modal__success-icon">✓</div>
                <h3>{copy.successTitle}</h3>
                <p>{copy.successText}</p>
                <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                  {copy.close}
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">{copy.eyebrow}</span>
                <h3>{copy.title}</h3>
                <p className="inquiry-modal__subtitle">{copy.subtitle}</p>

                <form onSubmit={handleSubmit} className="inquiry-form">
                  <div className="inquiry-form__row">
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

                  <div className="inquiry-form__row">
                    <label>
                      {copy.phoneLabel}
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder={copy.phonePlaceholder}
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
                    {copy.messageLabel}
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={update('message')}
                      placeholder={copy.messagePlaceholder}
                    />
                  </label>

                  <input type="text" name="_gotcha" className="inquiry-form__honeypot" tabIndex="-1" autoComplete="off" />

                  <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'submitting'}>
                    {status === 'submitting' ? copy.sending : copy.send}
                  </button>

                  {status === 'error' && <p className="inquiry-form__error">{errorMessage}</p>}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
