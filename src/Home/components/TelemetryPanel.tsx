import { useDocumentVisibility, useInViewport, useReducedMotion } from '@mantine/hooks'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'

import {
  ANTENNAS,
  DEVICE_FIELDS,
  TRAVELING_FIELDS,
  type AntennaTelemetry,
  type PipelineStep,
  type TelemetryField,
} from '../data/telemetry'
import type { TelemetryLabels } from '../data/types'
import {
  formatDbm,
  formatGhz,
  formatMbps,
  formatMs,
  formatSnr,
  throughputSamples,
} from '../utils'

const FORMATTERS: Record<TelemetryField, (value: number) => string> = {
  frequency: formatGhz,
  signal: formatDbm,
  snr: formatSnr,
  download: formatMbps,
  upload: formatMbps,
  latency: formatMs,
}

/** Footer stage shown while each reading travels. */
const TRIP_STEPS: readonly PipelineStep[] = ['extract', 'process', 'store']
const STEP_ORDER: readonly PipelineStep[] = ['extract', 'process', 'store', 'display']
const READOUT_FIELDS: readonly TelemetryField[] = TRAVELING_FIELDS

/** Pacing, in seconds: one reading leaves the device every TRIP_INTERVAL and takes TRAVEL_TIME to arrive. */
const FIRST_TRIP_AT = 0.4
const TRIP_INTERVAL = 1.3
const TRAVEL_TIME = 1.1
const DISPLAY_AT = FIRST_TRIP_AT + TRIP_INTERVAL * (TRAVELING_FIELDS.length - 1) + TRAVEL_TIME + 0.5
const CYCLE_LENGTH = DISPLAY_AT + 2.2

interface TelemetryPanelProps {
  labels: TelemetryLabels
  description: string
}

function Value({ children }: { children: string }) {
  return (
    <span key={children} className="animate-value-in inline-block">
      {children}
    </span>
  )
}

/** Vertical center of an element, in the same coordinates as the marker track. */
function centerOf(element: Element | null | undefined): number {
  return element instanceof HTMLElement ? element.offsetTop + element.offsetHeight / 2 : 0
}

/**
 * The one moving piece on the page: readings leave a device, cross to a dashboard and update it.
 * It rests when off screen, in a hidden tab, or when the visitor asks for reduced motion.
 */
export function TelemetryPanel({ labels, description }: TelemetryPanelProps) {
  const { ref: viewportRef, inViewport } = useInViewport<HTMLDivElement>()
  const reducedMotion = useReducedMotion()
  const visibility = useDocumentVisibility()
  const trackRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const deviceListRef = useRef<HTMLUListElement>(null)
  const readoutListRef = useRef<HTMLDListElement>(null)

  const [sourceIndex, setSourceIndex] = useState(0)
  const [activeField, setActiveField] = useState<TelemetryField | null>(null)
  const [step, setStep] = useState<PipelineStep>('extract')
  const [shown, setShown] = useState<AntennaTelemetry>(ANTENNAS[0])

  const source = ANTENNAS[sourceIndex] ?? ANTENNAS[0]
  const running = inViewport && visibility === 'visible'

  // With reduced motion the readings still change hands (highlight and values), only the marker stays still.
  useEffect(() => {
    if (!running) return
    const track = trackRef.current
    const dot = dotRef.current
    if (!track || !dot) return

    const distance = track.clientWidth - dot.offsetWidth
    // Each trip runs level with its device row, then rises up the dashboard's empty left padding to its readout.
    const rise = TRAVELING_FIELDS.map((field) => {
      const row = deviceListRef.current?.children[DEVICE_FIELDS.indexOf(field)]
      const readout = readoutListRef.current?.children[TRAVELING_FIELDS.indexOf(field)]
      return centerOf(readout) - centerOf(row)
    })
    const timeline = gsap.timeline({
      onComplete: () => {
        setActiveField(null)
        setSourceIndex((index) => (index + 1) % ANTENNAS.length)
      },
    })

    TRAVELING_FIELDS.forEach((field, index) => {
      const start = FIRST_TRIP_AT + index * TRIP_INTERVAL
      timeline.call(
        () => {
          setStep(TRIP_STEPS[index])
          setActiveField(field)
          if (!reducedMotion) {
            const row = deviceListRef.current?.children[DEVICE_FIELDS.indexOf(field)]
            track.style.top = `${centerOf(row)}px`
          }
        },
        undefined,
        start,
      )
      if (!reducedMotion) {
        timeline.fromTo(dot, { x: 0, y: 0, opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, start)
        timeline.to(dot, { x: distance, duration: 0.65, ease: 'power1.inOut' }, start)
        timeline.to(dot, { y: rise[index] ?? 0, duration: 0.45, ease: 'power2.inOut' }, start + 0.6)
        timeline.to(dot, { opacity: 0, duration: 0.2, ease: 'none' }, start + TRAVEL_TIME - 0.2)
      }
      timeline.call(
        () => {
          setActiveField(null)
          setShown((current) => ({ ...current, [field]: source[field] }))
        },
        undefined,
        start + TRAVEL_TIME,
      )
    })

    timeline.call(
      () => {
        setStep('display')
        setShown(source)
      },
      undefined,
      DISPLAY_AT,
    )
    timeline.to({}, { duration: Math.max(0, CYCLE_LENGTH - DISPLAY_AT) })

    return () => {
      timeline.kill()
      setActiveField(null)
    }
  }, [running, reducedMotion, sourceIndex, source])

  const bars = throughputSamples(shown.id, shown.throughput)
  const tallest = Math.max(...bars)

  return (
    <div
      ref={viewportRef}
      role="img"
      aria-label={description}
      className="overflow-hidden rounded-ui border border-line-strong bg-surface"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <p className="font-mono text-[13px] text-ink">
          {source.id}
          <span className="ml-3 text-ink-2">{source.ip}</span>
        </p>
        <p className="text-xs font-medium text-ink-2">{labels.sample}</p>
      </div>

      <div className="relative flex">
        <div className="w-1/2 border-r border-line sm:w-[54%]">
          <p className="pl-4 pr-5 pt-4 text-xs font-medium text-ink-2 sm:pl-5 sm:pr-14">{labels.device}</p>
          <ul ref={deviceListRef} className="mt-2 pb-3">
            {DEVICE_FIELDS.map((field) => {
              const isActive = activeField === field
              return (
                <li
                  key={field}
                  className={`flex items-center justify-between gap-2 whitespace-nowrap py-1.5 pl-4 pr-5 font-mono text-xs transition-colors duration-300 sm:pl-5 sm:pr-14 sm:text-[13px] ${
                    isActive ? 'bg-tint' : ''
                  }`}
                >
                  <span className="text-ink-2">{labels.fields[field]}</span>
                  <span
                    className={`tabular-nums transition-colors duration-300 ${
                      isActive ? 'font-medium text-accent-ink' : 'text-ink'
                    }`}
                  >
                    {FORMATTERS[field](source[field])}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-1 flex-col justify-between py-4 pl-5 pr-4 sm:pl-14 sm:pr-5">
          <div>
            <p className="text-xs font-medium text-ink-2">{labels.dashboard}</p>
            <dl ref={readoutListRef} className="mt-2 space-y-1.5">
              {READOUT_FIELDS.map((field) => (
                <div key={field} className="flex items-baseline justify-between gap-2">
                  <dt className="text-xs text-ink-2 sm:text-[13px]">{labels.fields[field]}</dt>
                  <dd className="whitespace-nowrap font-mono text-xs tabular-nums text-ink sm:text-sm">
                    <Value>{FORMATTERS[field](shown[field])}</Value>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-5">
            <div className="flex h-14 items-end gap-[3px]">              {bars.map((value, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className="h-full flex-1 origin-bottom bg-ink-2/50 transition-transform duration-700 ease-out"
                  style={{ transform: `scaleY(${Math.max(0.1, value / tallest)})` }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-xs text-ink-2 tabular-nums">{shown.throughput} Mbps</p>
          </div>
        </div>

        {/* Invisible track: the marker only ever crosses the empty gutter between the two columns. */}
        <div
          ref={trackRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-[calc(50%-0.75rem)] top-0 h-2 w-6 -translate-y-1/2 sm:left-[calc(54%-2.5rem)] sm:w-20"
        >
          <span ref={dotRef} className="absolute left-0 top-0 h-2 w-2 rounded-full bg-accent opacity-0" />
        </div>
      </div>

      <ol className="grid grid-cols-4 border-t border-line">
        {labels.steps.map((label, index) => {
          const isActive = step === STEP_ORDER[index]
          return (
            <li
              key={label}
              className={`relative px-3 py-3 text-xs transition-colors duration-300 sm:px-5 ${
                isActive ? 'font-medium text-ink' : 'text-ink-2'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -top-px h-0.5 bg-accent transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />
              {label}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
