import { IconArrowRight, IconCheck } from '@tabler/icons-react'

import { TRANSFER_FIELDS } from '../../data/network-automation'
import type { NetworkAutomationLabels } from '../../data/types'

interface DataPacketStreamProps {
  labels: NetworkAutomationLabels['transfer']
  /** Resting composition: the lines are drawn and no packets are rendered. */
  still?: boolean
}

interface PacketProps {
  field: (typeof TRANSFER_FIELDS)[number]
  /** Names the lane's packets for the timeline. */
  name: 'bridge-packet' | 'strip-packet'
}

/** One extracted field on its way to the dashboard, named so the visitor can read what travels. */
function Packet({ field, name }: PacketProps) {
  return (
    <span
      data-el={name}
      className="pointer-events-none absolute left-0 top-0 inline-flex h-[18px] items-center gap-1 whitespace-nowrap rounded-[3px] border border-line-strong bg-surface px-1 font-mono text-[10px] leading-none text-ink tabular-nums"
    >
      <span className="h-1.5 w-1.5 rounded-[1px] bg-accent" />
      <span className="text-ink-2">{field.key}</span>
      {field.value}
    </span>
  )
}

/**
 * Scene 4: the extracted data leaving Browser 1.
 *
 * Wide screens draw a bridge across the space Browser 2 is about to take and send each field
 * along it as a labelled packet. Narrow screens name the captured resource in a strip laid over
 * Browser 1 and send the same packets across a lane in that strip; the dashboard then rises over
 * Browser 1 below it.
 */
export function DataPacketStream({ labels, still = false }: DataPacketStreamProps) {
  return (
    <>
      {/* Stays between the two windows once they sit side by side. */}
      <span
        data-el="gap-arrow"
        aria-hidden="true"
        className="absolute left-[36%] top-1/2 z-10 hidden h-3 w-[3.5%] -translate-y-1/2 items-center justify-center text-accent-ink md:flex"
      >
        <IconArrowRight size={12} stroke={2} className="h-3 w-3" />
      </span>

      {!still && (
        <span
          data-el="bridge"
          aria-hidden="true"
          className="pointer-events-none absolute left-[39.5%] top-1/2 z-0 hidden h-6 w-[58%] -translate-y-1/2 md:block"
        >
          <span data-el="bridge-line" className="absolute inset-x-0 top-1/2 h-px origin-left bg-accent" />
          {TRANSFER_FIELDS.map((field) => (
            <Packet key={field.key} field={field} name="bridge-packet" />
          ))}
        </span>
      )}

      <div
        data-el="source-strip"
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-30 flex flex-col gap-1 rounded-[3px] border border-line-strong bg-tint px-2 py-1.5 md:hidden"
      >
        <span className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] font-medium leading-4 text-accent-ink">
          <IconCheck size={12} stroke={2.5} className="shrink-0" />
          <span className="truncate">{labels.source}</span>
        </span>
        <span data-el="strip-lane" className="relative h-[18px] w-full">
          <span data-el="strip-line" className="absolute inset-x-0 top-1/2 h-px origin-left bg-accent" />
          {!still &&
            TRANSFER_FIELDS.map((field) => <Packet key={field.key} field={field} name="strip-packet" />)}
        </span>
      </div>
    </>
  )
}
