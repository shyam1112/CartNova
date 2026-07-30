import { createContext, useContext, useEffect, useState } from 'react'

const LocaleContext = createContext(null)
const STORAGE_KEY = 'cartnova-locale'

function readCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

function getInitialLocale() {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'no') return saved
  const cookieLocale = readCookie('locale')
  if (cookieLocale === 'no') return 'no'
  return 'en'
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(getInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale === 'no' ? 'nb' : 'en'
  }, [locale])

  const setLocale = (next) => {
    window.localStorage.setItem(STORAGE_KEY, next)
    setLocaleState(next)
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within a LocaleProvider')
  return ctx
}
