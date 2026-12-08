import { useLocale } from '../../hooks/useLocale'
import { getContent } from '../data/content'
import type { SiteContent } from '../data/types'

export function useContent(): SiteContent {
  const { locale } = useLocale()
  return getContent(locale)
}
