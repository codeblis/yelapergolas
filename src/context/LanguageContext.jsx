import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const STORAGE_KEY = 'yp-lang'

const LanguageContext = createContext(null)

function detectDefaultLanguage() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'es' || stored === 'en') return stored
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(detectDefaultLanguage)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.lang = language
  }, [language])

  const t = (key, vars) => {
    const value = key.split('.').reduce((acc, part) => acc?.[part], translations[language])
    if (typeof value !== 'string') return key
    if (!vars) return value
    return Object.entries(vars).reduce((str, [name, val]) => str.replaceAll(`{${name}}`, String(val)), value)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
