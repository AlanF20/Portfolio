import { IconLock } from '@tabler/icons-react'
import type { ReactNode } from 'react'

interface BrowserWindowProps {
  /** Names the window and its address bar for the timeline. */
  id: 'browser-1' | 'browser-2'
  tab: string
  url: string
  /** Address that replaces `url` once the automation navigates on. */
  nextUrl?: string
  /** The outcome of the story: a firmer hairline and a steel-blue cap. */
  emphasized?: boolean
  className?: string
  children: ReactNode
}

export function BrowserWindow({
  id,
  tab,
  url,
  nextUrl,
  emphasized = false,
  className = '',
  children,
}: BrowserWindowProps) {
  return (
    <div
      data-el={id}
      className={`flex flex-col overflow-hidden rounded-ui border bg-surface ${
        emphasized ? 'border-line-strong' : 'border-line'
      } ${className}`}
    >
      {emphasized && <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-0.5 bg-accent" />}

      <div className="flex h-[26px] shrink-0 items-center gap-2 border-b border-line px-2.5">
        <span aria-hidden="true" className="flex shrink-0 items-center gap-[3px]">
          <span className="h-1 w-1 rounded-full bg-line-strong" />
          <span className="h-1 w-1 rounded-full bg-line-strong" />
          <span className="h-1 w-1 rounded-full bg-line-strong" />
        </span>
        <span className="truncate rounded-[3px] border border-line bg-paper px-1.5 text-[10px] font-medium leading-[16px] text-ink">
          {tab}
        </span>
      </div>

      <div className="relative h-[26px] shrink-0 border-b border-line px-1.5 py-[3px] xl:px-2">
        <div className="flex h-full items-center gap-1 overflow-hidden rounded-[3px] border border-line bg-paper px-1 font-mono text-[10px] leading-none text-ink-2 xl:gap-1.5 xl:px-1.5">
          <IconLock size={10} stroke={2} aria-hidden="true" className="shrink-0" />
          <span className="grid min-w-0 flex-1">
            <span data-el={`${id}-url`} className="col-start-1 row-start-1 truncate">
              {url}
            </span>
            {nextUrl && (
              <span data-el={`${id}-url-next`} className="col-start-1 row-start-1 truncate text-ink">
                {nextUrl}
              </span>
            )}
          </span>
        </div>
        <span
          data-el={`${id}-progress`}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent"
        />
      </div>

      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  )
}
