import { IconCheck } from '@tabler/icons-react'

import { CUSTOMER_RECORDS, DASHBOARD_METRICS } from '../../data/network-automation'
import type { NetworkAutomationLabels } from '../../data/types'
import { CustomerTable } from './CustomerTable'
import { MetricCard } from './MetricCard'

/** Browser 2's page: the operations dashboard the extracted data feeds. */
export function MonitoringDashboard({ labels }: { labels: NetworkAutomationLabels['dashboard'] }) {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-surface p-2">
      <div data-el="dash-head" className="flex items-center justify-between gap-2">
        <p className="truncate text-[11px] font-semibold leading-4 text-ink">{labels.title}</p>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-[3px] border border-line-strong bg-tint px-1.5 text-[10px] font-medium leading-4 text-accent-ink">
          <IconCheck size={10} stroke={2.5} aria-hidden="true" />
          {labels.synced}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {DASHBOARD_METRICS.map((metric) => (
          <MetricCard key={metric.key} label={labels.metrics[metric.key]} value={metric.value} />
        ))}
      </div>

      <CustomerTable records={CUSTOMER_RECORDS} labels={labels} />
    </div>
  )
}
