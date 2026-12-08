import type { Locale } from '../lib/locale-context'

export const CONTAINER_CLASS = 'mx-auto w-full max-w-page px-5 sm:px-8'

const BUTTON_BASE_CLASS =
  'items-center justify-center gap-2 rounded-ui text-sm font-medium transition-colors duration-200'

export const BUTTON_PRIMARY_CLASS = `inline-flex h-11 px-5 ${BUTTON_BASE_CLASS} bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-hover`

export const BUTTON_SECONDARY_CLASS = `inline-flex h-11 px-5 ${BUTTON_BASE_CLASS} border border-line-strong text-ink hover:border-ink hover:bg-surface`

/** Same look as the secondary button, without the display utility: the caller decides when it shows. */
export const BUTTON_SECONDARY_COMPACT_CLASS = `h-10 whitespace-nowrap px-4 ${BUTTON_BASE_CLASS} border border-line-strong text-ink hover:border-ink hover:bg-surface`

export const BUTTON_QUIET_CLASS = `inline-flex h-10 w-10 px-0 ${BUTTON_BASE_CLASS} text-ink-2 hover:bg-surface hover:text-ink`

const PERIOD_PATTERN = /^(\d{4})(?:-(\d{2}))?$/

/** Formats "YYYY" as "2022" and "YYYY-MM" as "Sept 2025" / "Sep 2025". */
export function formatPeriodValue(value: string, locale: Locale): string {
  const match = PERIOD_PATTERN.exec(value)
  if (!match) return value
  const [, year, month] = match
  if (month === undefined) return year
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, 1))
  const formatted = new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
  return locale === 'es' ? formatted.charAt(0).toUpperCase() + formatted.slice(1) : formatted
}
