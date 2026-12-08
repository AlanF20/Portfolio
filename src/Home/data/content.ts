import type { Locale } from '../../lib/locale-context'
import { contentEn } from './content-en'
import { contentEs } from './content-es'
import type { SiteContent } from './types'

const CONTENT: Record<Locale, SiteContent> = { es: contentEs, en: contentEn }

export function getContent(locale: Locale): SiteContent {
  return CONTENT[locale]
}
