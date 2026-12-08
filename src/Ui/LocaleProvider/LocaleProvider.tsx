import { useLocalStorage } from '@mantine/hooks'
import type { ReactNode } from 'react'

import {
  DEFAULT_LOCALE,
  LocaleContext,
  LOCALE_STORAGE_KEY,
  type Locale,
} from '../../lib/locale-context'

interface LocaleProviderProps {
  children: ReactNode
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setStoredLocale] = useLocalStorage<Locale>({
    key: LOCALE_STORAGE_KEY,
    defaultValue: DEFAULT_LOCALE,
  })

  const setLocale = (next: Locale) => {
    setStoredLocale(next)
    document.documentElement.lang = next
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}
