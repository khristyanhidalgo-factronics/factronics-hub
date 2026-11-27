import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { createTranslator, type Language, type TranslateFn } from './translator'

const STORAGE_KEY = 'factronics.lang'

interface I18nContextValue {
  lang: Language
  setLang: (language: Language) => void
  t: TranslateFn
}

const I18nContext = createContext<I18nContextValue | null>(null)

function readInitialLanguage(initialLanguage?: Language): Language {
  if (initialLanguage) return initialLanguage
  if (typeof window === 'undefined') return 'es'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    // localStorage puede estar bloqueado; el idioma principal sigue siendo ES.
  }
  return 'es'
}

export function I18nProvider({
  children,
  initialLanguage,
}: {
  children: ReactNode
  initialLanguage?: Language
}) {
  const [lang, setLangState] = useState<Language>(() => readInitialLanguage(initialLanguage))

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((language: Language) => {
    setLangState(language)
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Preferencia no persistida; la app sigue funcionando.
    }
  }, [])

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t: createTranslator(lang) }),
    [lang, setLang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n debe usarse dentro de I18nProvider')
  }
  return context
}

export { STORAGE_KEY as LANGUAGE_STORAGE_KEY }
