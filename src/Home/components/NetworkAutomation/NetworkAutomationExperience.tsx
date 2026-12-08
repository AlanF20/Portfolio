import { useReducedMotion } from '@mantine/hooks'
import type { RefObject } from 'react'

import { DASHBOARD_URL, SOURCE_DEVICE } from '../../data/network-automation'
import type { NetworkAutomationLabels } from '../../data/types'
import { useNetworkAutomation } from '../../hooks/useNetworkAutomation'
import { AnimationControls } from './AnimationControls'
import { BrowserWindow } from './BrowserWindow'
import { DataPacketStream } from './DataPacketStream'
import { MonitoringDashboard } from './MonitoringDashboard'
import { NetworkInspector } from './NetworkInspector'
import { PerformanceComparison } from './PerformanceComparison'
import { UbiquitiInterface, UbiquitiMonitor } from './UbiquitiInterface'

interface NetworkAutomationExperienceProps {
  labels: NetworkAutomationLabels
  /** Accessible name read instead of the mock interfaces, which are hidden from assistive technology. */
  description: string
}

/**
 * The hero's case study: Playwright signs in to a Ubiquiti antenna interface, intercepts its `config`
 * response and feeds a custom dashboard. It plays once on mount and then rests on the final
 * comparison until replayed. With reduced motion it renders that final composition directly.
 */
export function NetworkAutomationExperience({ labels, description }: NetworkAutomationExperienceProps) {
  const reducedMotion = useReducedMotion(undefined, { getInitialValueInEffect: false })

  if (reducedMotion) return <ExperienceFrame labels={labels} description={description} still />

  return <AnimatedExperience labels={labels} description={description} />
}

function AnimatedExperience({ labels, description }: NetworkAutomationExperienceProps) {
  const { containerRef, viewportRef, replay } = useNetworkAutomation()

  return (
    <ExperienceFrame
      labels={labels}
      description={description}
      still={false}
      containerRef={containerRef}
      viewportRef={viewportRef}
      onReplay={replay}
    />
  )
}

interface ExperienceFrameProps extends NetworkAutomationExperienceProps {
  /** `true` renders the closing composition as plain markup, with nothing to animate. */
  still: boolean
  containerRef?: RefObject<HTMLDivElement | null>
  viewportRef?: (node: HTMLDivElement | null) => void
  onReplay?: () => void
}

function ExperienceFrame({ labels, description, still, containerRef, viewportRef, onReplay }: ExperienceFrameProps) {
  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={description}
      data-testid="hero-demo"
      className="overflow-hidden rounded-ui border border-line-strong bg-surface"
    >
      <AnimationControls labels={labels} onReplay={onReplay} />

      {/* Fixed height keeps the hero from shifting as scenes change. */}
      <div
        ref={viewportRef}
        aria-hidden="true"
        className="relative h-[488px] bg-paper p-2 md:h-[422px] md:p-2.5"
      >
        <div className="relative h-full w-full">
          <Stage labels={labels} still={still} />
        </div>
      </div>

      <PerformanceComparison labels={labels.comparison} />
    </div>
  )
}

/** The inspector and the dashboard take the same right-hand slot, so one turns into the other. */
const RIGHT_SLOT = 'md:left-auto md:right-0 md:w-[60.5%]'

/** Everything inside the stage is positioned in percentages of it, so the story holds at any width. */
function Stage({ labels, still }: { labels: NetworkAutomationLabels; still: boolean }) {
  // On narrow screens the dashboard ends up covering Browser 1, so the resting composition there
  // goes without the window, exactly as the animation ends.
  const sourceWindow = still ? 'hidden md:flex md:w-[36%]' : 'md:w-[46%]'

  return (
    <>
      <BrowserWindow
        id="browser-1"
        tab={labels.source.tab}
        url={still ? SOURCE_DEVICE.statusUrl : SOURCE_DEVICE.loginUrl}
        nextUrl={still ? undefined : SOURCE_DEVICE.statusUrl}
        className={`absolute inset-0 z-10 md:right-auto md:left-0 ${sourceWindow}`}
      >
        {still ? <UbiquitiMonitor labels={labels.source} /> : <UbiquitiInterface labels={labels.source} />}
      </BrowserWindow>

      {!still && <NetworkInspector labels={labels.inspector} className={`absolute inset-0 z-20 ${RIGHT_SLOT}`} />}

      <DataPacketStream labels={labels.transfer} still={still} />

      <BrowserWindow
        id="browser-2"
        tab={labels.dashboard.tab}
        url={DASHBOARD_URL}
        emphasized
        className={`absolute inset-x-0 bottom-0 top-[60px] z-10 md:top-0 ${RIGHT_SLOT}`}
      >
        <MonitoringDashboard labels={labels.dashboard} />
      </BrowserWindow>
    </>
  )
}
