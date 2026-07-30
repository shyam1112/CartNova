import { useLocale } from '../i18n/LocaleContext'
import './LanguageToggle.css'

export default function LanguageToggle({ className = '' }) {
  const { locale, setLocale } = useLocale()

  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label="Language">
      <button
        type="button"
        className={`lang-toggle__btn ${locale === 'en' ? 'is-active' : ''}`}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-toggle__btn ${locale === 'no' ? 'is-active' : ''}`}
        onClick={() => setLocale('no')}
      >
        NO
      </button>
    </div>
  )
}
