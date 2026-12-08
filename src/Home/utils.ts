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

export function formatDbm(value: number): string {
  return `${value} dBm`
}

export function formatGhz(value: number): string {
  return `${value.toFixed(1)} GHz`
}

export function formatMbps(value: number): string {
  return `${value} Mbps`
}

export function formatMs(value: number): string {
  return `${value} ms`
}

export function formatSnr(value: number): string {
  return `${value} dB`
}

/** Deterministic bar heights for the throughput chart, derived from the antenna id. */
export function throughputSamples(antennaId: string, throughput: number, count = 18): number[] {
  let seed = 0
  for (const char of antennaId) seed = (seed * 31 + char.charCodeAt(0)) >>> 0
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed / 0x7fffffff
  }
  return Array.from({ length: count }, (_, index) => {
    const drift = (rand() - 0.5) * 0.3
    return Math.max(10, Math.round(throughput * (0.5 + drift + (index / count) * 0.18)))
  })
}
