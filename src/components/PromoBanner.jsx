import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/LocaleContext'
import './PromoBanner.css'

const SESSION_KEY = 'cartnova-promo-dismissed'

const MONTH_LOCALE = { en: 'en-US', no: 'nb-NO' }

const COPY = {
  en: {
    text: (month) => `Limited-time offer: Book a free Shopify store audit in ${month} and get 10% off your first project.`,
    cta: 'Claim Offer',
    dismiss: 'Dismiss',
  },
  no: {
    text: (month) => `Tidsbegrenset tilbud: Book en gratis Shopify-butikkgjennomgang i ${month} og få 10 % rabatt på ditt første prosjekt.`,
    cta: 'Få tilbudet',
    dismiss: 'Lukk',
  },
}

export default function PromoBanner() {
  const { locale } = useLocale()
  const copy = COPY[locale]
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1')

  if (dismissed) return null

  const month = new Date().toLocaleString(MONTH_LOCALE[locale], { month: 'long' })

  const close = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setDismissed(true)
  }

  return (
    <div className="promo-banner">
      <div className="promo-banner__inner">
        <p className="promo-banner__text">
          {copy.text(month)} <Link to="/contact" className="promo-banner__link">{copy.cta} →</Link>
        </p>
        <button type="button" className="promo-banner__close" aria-label={copy.dismiss} onClick={close}>
          ×
        </button>
      </div>
    </div>
  )
}
