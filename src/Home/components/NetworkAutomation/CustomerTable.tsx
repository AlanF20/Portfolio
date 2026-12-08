import { IconAlertTriangle, IconCircleCheck } from '@tabler/icons-react'

import type { CustomerRecord } from '../../data/network-automation'
import type { NetworkAutomationLabels } from '../../data/types'

interface CustomerTableProps {
  records: readonly CustomerRecord[]
  labels: Pick<NetworkAutomationLabels['dashboard'], 'columns' | 'online' | 'degraded'>
}

/*
 * Eight fields in five cells: the address sits under the customer, the model under the POP and TX
 * under RX. Once the table itself is 392px wide or more, each field gets its own column. The tracks
 * follow the widest sample value of each cell, so nothing is cut in the 248px the dashboard has at
 * 1280px. The frequency is set against the right edge of its track so it never reads as part of
 * the throughput beside it.
 */
const STACKED_COLUMNS =
  'grid-cols-[minmax(0,66fr)_minmax(0,46fr)_minmax(0,30fr)_minmax(0,27fr)_minmax(0,48fr)] gap-x-[3px]'
const WIDE_COLUMNS =
  '@min-[392px]:grid-cols-[minmax(0,60fr)_minmax(0,44fr)_minmax(0,32fr)_minmax(0,24fr)_minmax(0,28fr)_minmax(0,47fr)_minmax(0,66fr)_minmax(0,50fr)] @min-[392px]:gap-x-1.5'
const WIDE_ONLY = 'hidden @min-[392px]:block'
const STACKED_ONLY = 'block @min-[392px]:hidden'
const CELL = 'min-w-0'

export function CustomerTable({ records, labels: text }: CustomerTableProps) {
  const { columns } = text

  return (
    <div className="@container min-w-0 flex-1">
      <div className="overflow-hidden rounded-[3px] border border-line bg-paper">
        <div
          className={`grid border-b border-line px-0.5 py-1 text-[10px] font-medium leading-[14px] text-ink-2 @min-[392px]:py-2 ${STACKED_COLUMNS} ${WIDE_COLUMNS}`}
        >
          <span className={`truncate ${CELL}`}>{columns.customer}</span>
          <span className={`truncate ${CELL}`}>{columns.pop}</span>
          <span className={CELL}>
            <span className={`truncate ${STACKED_ONLY}`}>{columns.throughput}</span>
            <span className={`truncate ${WIDE_ONLY}`}>{columns.rx}</span>
          </span>
          <span className={`truncate ${CELL} ${WIDE_ONLY}`}>{columns.tx}</span>
          <span className={`truncate text-right ${CELL}`}>{columns.frequency}</span>
          <span className={`truncate ${CELL} ${WIDE_ONLY}`}>{columns.model}</span>
          <span className={`truncate ${CELL} ${WIDE_ONLY}`}>{columns.address}</span>
          <span className={`truncate ${CELL}`}>{columns.status}</span>
        </div>

        {records.map((record) => {
          const online = record.status === 'online'
          return (
            <div
              key={record.id}
              data-el="dash-row"
              className={`relative grid border-t border-line px-0.5 py-0.5 @min-[392px]:py-2 ${STACKED_COLUMNS} ${WIDE_COLUMNS} ${
                record.fromSource ? 'bg-tint' : ''
              }`}
            >
              {record.fromSource && (
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-accent" />
              )}

              <span className={CELL}>
                <span className="block truncate text-[11px] font-medium leading-[14px] text-ink">
                  {record.name}
                </span>
                <span className={`block truncate text-[10px] leading-[13px] text-ink-2 ${STACKED_ONLY}`}>
                  {record.address}
                </span>
              </span>

              <span className={CELL}>
                <span
                  className={`block truncate font-mono text-[11px] leading-[14px] tabular-nums ${
                    record.fromSource ? 'font-medium text-accent-ink' : 'text-ink'
                  }`}
                >
                  {record.pop}
                </span>
                <span className={`block truncate font-mono text-[10px] leading-[13px] text-ink-2 ${STACKED_ONLY}`}>
                  {record.model}
                </span>
              </span>

              <span className={CELL}>
                <span className="block truncate font-mono text-[11px] leading-[14px] text-ink tabular-nums">
                  {record.rx}
                </span>
                <span className={`block truncate font-mono text-[10px] leading-[13px] text-ink-2 ${STACKED_ONLY}`}>
                  {record.tx}
                </span>
              </span>

              <span className={`truncate font-mono text-[10px] text-ink-2 tabular-nums ${CELL} ${WIDE_ONLY}`}>
                {record.tx}
              </span>
              <span className={`truncate text-right font-mono text-[10px] text-ink-2 tabular-nums ${CELL}`}>
                {record.frequencyMhz}
              </span>
              <span className={`truncate font-mono text-[10px] text-ink-2 tabular-nums ${CELL} ${WIDE_ONLY}`}>
                {record.model}
              </span>
              <span className={`truncate text-[10px] text-ink-2 ${CELL} ${WIDE_ONLY}`}>{record.address}</span>

              <span className={`flex items-center gap-1 text-[11px] font-medium leading-[14px] text-ink ${CELL}`}>
                {online ? (
                  <IconCircleCheck size={11} stroke={2.5} aria-hidden="true" className="shrink-0 text-accent-ink" />
                ) : (
                  <IconAlertTriangle size={11} stroke={2.5} aria-hidden="true" className="shrink-0 text-ink-2" />
                )}
                <span className="truncate">{online ? text.online : text.degraded}</span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
