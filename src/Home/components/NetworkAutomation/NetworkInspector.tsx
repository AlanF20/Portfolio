import { IconCheck, IconCircleCheck, IconCode } from '@tabler/icons-react'

import { BACKGROUND_REQUESTS, PAYLOAD_LINES, TARGET_REQUEST } from '../../data/network-automation'
import type { NetworkAutomationLabels } from '../../data/types'

interface NetworkInspectorProps {
  labels: NetworkAutomationLabels['inspector']
  className?: string
}

const REQUEST_ROW =
  'grid grid-cols-[minmax(0,1fr)_auto_84px] items-center gap-2 rounded-[2px] px-2 py-0.5 font-mono text-[10px] leading-4'
const SECTION = 'border-b border-line px-2.5 py-2.5'

/** Scene 3: Playwright's view of the page's HTTP traffic and what the parser makes of `config`. */
export function NetworkInspector({ labels, className = '' }: NetworkInspectorProps) {
  const lastLine = PAYLOAD_LINES.length - 1

  return (
    <div
      data-el="inspector"
      className={`flex flex-col overflow-hidden rounded-ui border border-line-strong bg-surface ${className}`}
    >
      <div className="flex h-[26px] shrink-0 items-center justify-between gap-2 border-b border-line px-2.5">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-semibold leading-4 text-ink">
          <IconCode size={13} stroke={1.75} aria-hidden="true" className="shrink-0 text-accent-ink" />
          <span className="truncate">{labels.title}</span>
        </span>
        <span className="shrink-0 rounded-[3px] border border-line bg-paper px-1.5 font-mono text-[10px] font-medium leading-[14px] text-ink-2">
          {labels.tool}
        </span>
      </div>

      <ul className={`space-y-1 ${SECTION}`}>
        {BACKGROUND_REQUESTS.map((request) => (
          <li key={request.path} data-el="inspector-request" className={`${REQUEST_ROW} text-ink-2`}>
            <span className="truncate">
              <span className="font-medium text-ink">GET</span> {request.path}
            </span>
            <span className="tabular-nums">{request.status}</span>
            <span className="text-right tabular-nums">{request.time}</span>
          </li>
        ))}
        <li
          data-el="inspector-target"
          className={`${REQUEST_ROW} border border-line-strong border-l-2 border-l-accent bg-tint text-ink`}
        >
          <span className="truncate font-medium">GET {TARGET_REQUEST.path}</span>
          <span className="tabular-nums">{TARGET_REQUEST.status}</span>
          <span
            data-el="intercepted-badge"
            className="inline-flex justify-center rounded-[2px] bg-accent px-1.5 font-sans text-[10px] font-medium leading-4 text-on-accent"
          >
            {labels.intercepted}
          </span>
        </li>
      </ul>

      <div data-el="payload-section" className={SECTION}>
        <p className="mb-1.5 text-[10px] leading-[14px] text-ink-2">{labels.payload}</p>
        <pre className="overflow-hidden rounded-[3px] border border-line bg-paper px-2 py-2 font-mono text-[10px] leading-[17px] text-ink-2">
          {PAYLOAD_LINES.map((line, lineIndex) => (
            <span key={lineIndex} className="block whitespace-pre pl-2">
              {line.map((field, fieldIndex) => (
                <span key={field.key} data-el="payload-field">
                  {lineIndex === 0 && fieldIndex === 0 && '{ '}
                  <span>"{field.key}": </span>
                  <span className={field.isText ? 'text-accent-ink' : 'text-ink tabular-nums'}>
                    {field.value}
                  </span>
                  {fieldIndex < line.length - 1 ? ', ' : lineIndex < lastLine ? ',' : ' }'}
                </span>
              ))}
            </span>
          ))}
        </pre>
      </div>

      <ol className="my-auto grid grid-cols-2 gap-x-3 gap-y-2 px-2.5 py-2.5">
        {labels.steps.map((step, index) => (
          <li
            key={index}
            data-el="parse-step"
            className="flex min-w-0 items-center gap-1.5 text-[10px] leading-4 text-ink"
          >
            <IconCheck size={12} stroke={2.5} aria-hidden="true" className="shrink-0 text-accent-ink" />
            <span className="truncate">{step}</span>
          </li>
        ))}
      </ol>

      <div
        data-el="parsed-badge"
        className="flex items-center justify-between gap-2 border-t border-line-strong bg-tint px-2.5 py-2"
      >
        <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[10px] font-medium leading-4 text-accent-ink">
          <IconCircleCheck size={13} stroke={2} aria-hidden="true" className="shrink-0" />
          <span className="truncate">{labels.parsed}</span>
        </span>
        <span className="shrink-0 font-mono text-[10px] leading-[14px] text-ink-2">200 OK</span>
      </div>
    </div>
  )
}
