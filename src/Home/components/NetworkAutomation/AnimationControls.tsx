import { IconRotateClockwise } from '@tabler/icons-react'

import type { NetworkAutomationLabels } from '../../data/types'

interface AnimationControlsProps {
  labels: NetworkAutomationLabels
  /** Without it the strip shows only the closing caption, as it does at rest under reduced motion. */
  onReplay?: () => void
}

/** Status strip: which step of the story is running, the sample-data note and the replay control. */
export function AnimationControls({ labels, onReplay }: AnimationControlsProps) {
  const captions = onReplay ? labels.stages : labels.stages.slice(-1)

  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-1.5 sm:px-3.5 sm:py-2">
      <div aria-hidden="true" className="flex min-w-0 flex-1 items-start gap-2">
        <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
        {/* Two lines of room on a phone, so the caption keeps the name of who is acting. */}
        <div className="relative h-8 min-w-0 flex-1 sm:h-4">
          {/* Keyed by position: the timeline holds on to these nodes, so they must survive a language change. */}
          {captions.map((stage, index) => (
            <p
              key={index}
              data-el="stage-caption"
              className="absolute inset-x-0 top-0 overflow-hidden font-mono text-[11px] leading-4 text-ink sm:truncate"
            >
              {/* The actor fits on two lines from 360px up; narrower phones get the step alone. */}
              <span className="hidden min-[360px]:inline">{stage.source} · </span>
              {stage.status}
            </p>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <span className="text-xs font-medium leading-4 text-ink-2">{labels.sample}</span>
        {onReplay && (
          <button
            type="button"
            onClick={onReplay}
            aria-label={labels.replayLabel}
            title={labels.replayLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-line-strong bg-paper text-ink-2 transition-colors duration-200 hover:border-ink hover:text-ink sm:h-8 sm:w-auto sm:gap-1 sm:px-2"
          >
            <IconRotateClockwise size={14} stroke={1.75} aria-hidden="true" className="sm:h-3 sm:w-3" />
            <span className="hidden text-xs font-medium sm:inline">{labels.replay}</span>
          </button>
        )}
      </div>
    </div>
  )
}
