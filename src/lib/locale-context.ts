import { createContext } from 'react'

export type Locale = 'es' | 'en'

/** Stored as JSON by Mantine's useLocalStorage; mirrored in the boot script of index.html. */
export const LOCALE_STORAGE_KEY = 'alanify:locale'
export const DEFAULT_LOCALE: Locale = 'es'

export const LOCALE_LABELS: Record<Locale, string> = { es: 'ES', en: 'EN' }

export interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
