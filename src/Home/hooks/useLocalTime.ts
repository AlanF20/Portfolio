import { useInterval } from '@mantine/hooks'
import { useEffect, useState } from 'react'
import type { Locale } from '../../lib/locale-context'

/** Local time at a location, e.g. "14:32 CST", refreshed twice a minute. */
export function useLocalTime(timeZone: string, locale: Locale): string {
  const [now, setNow] = useState(() => new Date())
  const { stop } = useInterval(() => setNow(new Date()), 30000, { autoInvoke: true })

  useEffect(() => stop, [stop])

  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone,
    timeZoneName: 'short',
  }).format(now)
}
