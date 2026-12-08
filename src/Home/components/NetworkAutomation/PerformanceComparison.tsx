import { IconArrowRight } from '@tabler/icons-react'

import type { NetworkAutomationLabels } from '../../data/types'

/** Scene 6: the manual lookup the dashboard replaced, next to the lookup it made possible. */
export function PerformanceComparison({ labels }: { labels: NetworkAutomationLabels['comparison'] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 border-t border-line px-3 py-2 sm:px-3.5 sm:py-2.5">
      <div data-el="comparison-before">
        <p className="flex items-baseline gap-2">
          <span className="text-[10px] font-medium leading-4 text-ink-2">{labels.before}</span>
          <span className="font-mono text-[13px] font-medium leading-4 text-ink-2 tabular-nums">
            {labels.beforeTime}
          </span>
        </p>
        <p className="truncate text-[11px] leading-4 text-ink-2">{labels.beforeDetail}</p>
      </div>

      <span data-el="comparison-arrow" className="flex shrink-0 text-ink-2">
        <IconArrowRight size={14} stroke={1.75} aria-hidden="true" />
      </span>

      <div data-el="comparison-after" className="border-l-2 border-accent pl-2.5">
        <p className="flex items-baseline gap-2">
          <span className="text-[10px] font-medium leading-4 text-accent-ink">{labels.after}</span>
          <span className="font-mono text-[13px] font-medium leading-4 text-ink tabular-nums">
            {labels.afterTime}
          </span>
        </p>
        <p className="truncate text-[11px] leading-4 text-ink">{labels.afterDetail}</p>
      </div>
    </div>
  )
}
