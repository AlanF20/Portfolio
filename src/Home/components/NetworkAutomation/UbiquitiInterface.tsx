import { IconCheck, IconCircleCheck, IconTerminal2 } from '@tabler/icons-react'

import { SOURCE_DEVICE } from '../../data/network-automation'
import type { NetworkAutomationLabels } from '../../data/types'

type SourceLabels = NetworkAutomationLabels['source']

/** A dish on a mast, with the feed lit and three emission arcs that the timeline wakes up. */
function Antenna() {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true" fill="none" className="shrink-0">
      <path
        d="M8 34.5h8M12 34.5v-13M9.8 24.4A13 13 0 0 1 17.6 7.8M12.4 22.6 24.6 14.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-ink-2"
      />
      <circle cx="24.6" cy="14.2" r="1.7" className="fill-accent" />
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="text-accent-ink">
        <path data-el="antenna-arc" d="M27.8 10.4A5 5 0 0 1 27.8 18" />
        <path data-el="antenna-arc" d="M30.4 7.3A9 9 0 0 1 30.4 21.1" />
        <path data-el="antenna-arc" d="M33 4.2A13 13 0 0 1 33 24.2" />
      </g>
    </svg>
  )
}

/** One of the two fields Playwright fills in: the text is revealed by the timeline while its caret keeps pace. */
function LoginField({ label, value, spaced }: { label: string; value: string; spaced?: boolean }) {
  return (
    <div>
      <span className="block text-[10px] leading-[14px] text-ink-2">{label}</span>
      <span
        className={`relative mt-0.5 flex h-7 items-center rounded-[3px] border border-line-strong bg-paper pl-2 pr-1 font-mono text-[11px] text-ink ${
          spaced ? 'tracking-[0.08em]' : ''
        }`}
      >
        <span data-el="login-field" className="inline-block whitespace-nowrap">
          {value}
        </span>
        <span
          data-el="login-caret"
          aria-hidden="true"
          className="absolute left-2 top-1/2 h-3.5 w-[1.5px] -translate-y-1/2 bg-accent"
        />
      </span>
    </div>
  )
}

/** Scene 1: the sign-in page Playwright fills in by itself. */
function UbiquitiLogin({ labels }: { labels: SourceLabels }) {
  return (
    <div data-el="login-view" className="absolute inset-0 flex flex-col bg-surface p-3">
      <div className="mx-auto flex w-full max-w-[232px] flex-1 flex-col justify-center gap-2.5">
        <div className="border-b border-line pb-2">
          <p className="flex items-baseline gap-2">
            <span className="text-[11px] font-semibold leading-4 text-ink">airOS</span>
            <span className="truncate font-mono text-[10px] text-ink-2 tabular-nums">{SOURCE_DEVICE.ip}</span>
          </p>
          <p className="mt-0.5 text-[11px] leading-4 text-ink">{labels.loginTitle}</p>
          <p className="mt-0.5 flex items-center gap-1 text-[10px] leading-[14px] text-ink-2">
            <IconTerminal2 size={11} stroke={2} aria-hidden="true" className="shrink-0 text-accent-ink" />
            {labels.automatedSession}
          </p>
        </div>

        <LoginField label={labels.username} value={SOURCE_DEVICE.username} />
        <LoginField label={labels.password} value={SOURCE_DEVICE.password} spaced />

        <span
          data-el="login-submit"
          className="mt-0.5 inline-flex h-7 w-fit items-center rounded-[3px] bg-accent px-3 text-[11px] font-medium text-on-accent"
        >
          {labels.signIn}
        </span>
        <p data-el="login-auth-ok" className="flex items-center gap-1 text-[10px] leading-4 text-accent-ink">
          <IconCheck size={12} stroke={2.5} aria-hidden="true" />
          {labels.authenticated}
        </p>
      </div>
    </div>
  )
}

/** Scene 2 onward: the antenna monitoring panel with its link readings. */
export function UbiquitiMonitor({ labels }: { labels: SourceLabels }) {
  return (
    <div data-el="monitor-view" className="absolute inset-0 flex flex-col justify-between gap-2.5 bg-surface p-3">
      <div data-el="monitor-head" className="flex items-center gap-2.5 border-b border-line pb-2.5">
        <Antenna />
        <div className="min-w-0">
          <p className="truncate font-mono text-[11px] font-medium leading-[14px] text-ink">{SOURCE_DEVICE.id}</p>
          <p className="truncate font-mono text-[10px] leading-[14px] text-ink-2 tabular-nums">{SOURCE_DEVICE.ip}</p>
          <p className="truncate text-[10px] leading-[14px] text-ink-2">{SOURCE_DEVICE.model}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <span
          data-el="monitor-status"
          className="inline-flex w-fit items-center gap-1 rounded-[3px] border border-line bg-paper px-1.5 text-[10px] font-medium leading-[16px] text-ink"
        >
          <IconCircleCheck size={11} stroke={2} aria-hidden="true" className="shrink-0 text-accent-ink" />
          {labels.connected}
        </span>
        <p className="mt-2.5 text-[10px] leading-[14px] text-ink-2">{labels.link}</p>
        <dl className="mt-1 border-t border-line">
          {SOURCE_DEVICE.readings.map((reading) => (
            <div
              key={reading.key}
              data-el="monitor-reading"
              className="flex items-center justify-between gap-2 border-b border-line py-1.5"
            >
              <dt className="text-[10px] leading-[14px] text-ink-2">{labels.readings[reading.key]}</dt>
              <dd className="font-mono text-[11px] font-medium leading-[14px] text-ink tabular-nums">
                {reading.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex h-5 items-center">
        <span
          data-el="captured-pill"
          className="inline-flex items-center gap-1 rounded-[3px] border border-line-strong bg-tint px-1.5 font-mono text-[10px] font-medium leading-4 text-accent-ink"
        >
          <IconCheck size={10} stroke={2.5} aria-hidden="true" />
          GET /config
        </span>
      </div>
    </div>
  )
}

/** Browser 1's page: the sign-in form on top, the monitoring panel beneath it, revealed once the form leaves. */
export function UbiquitiInterface({ labels }: { labels: SourceLabels }) {
  return (
    <>
      <UbiquitiMonitor labels={labels} />
      <UbiquitiLogin labels={labels} />
    </>
  )
}
