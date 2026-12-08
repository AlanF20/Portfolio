import { useGSAP } from '@gsap/react'
import { useDocumentVisibility, useIntersection } from '@mantine/hooks'
import { gsap } from 'gsap'
import { useLayoutEffect, useRef, useState } from 'react'

import {
  FIRST_SCENE,
  LAST_SCENE,
  buildNetworkAutomationTimeline,
  type Scene,
} from '../components/NetworkAutomation/timeline'

gsap.registerPlugin(useGSAP)

/** `resting` means paused because nobody can watch it: the stage is off screen or the tab is hidden. */
type Playback = 'playing' | 'resting' | 'complete'

/**
 * How much of the stage must be in view before the story plays for the first time. On a phone the
 * stage opens just above the fold, and a story that began with its first pixel would be half over
 * by the time the visitor reaches it.
 */
const FIRST_PLAY_VISIBILITY = 0.6

/**
 * Runs the network automation story in the element `containerRef` is attached to.
 *
 * One master timeline is built per layout through gsap.matchMedia(), so crossing the tablet
 * breakpoint rebuilds it for the new composition instead of fighting the old one. The story plays
 * once, rests whenever the stage is off screen or the tab is hidden, and `replay()` restarts it from
 * the same first frame; once it has run to its end, a rebuilt timeline opens on that end. The
 * container reports its progress in `data-scene` and `data-playback`.
 */
export function useNetworkAutomation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref: viewportRef, entry } = useIntersection<HTMLDivElement>({
    threshold: [0, FIRST_PLAY_VISIBILITY],
  })
  const visibility = useDocumentVisibility()
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const restingRef = useRef(true)
  const seenRef = useRef(false)
  const [begun, setBegun] = useState(false)

  const { contextSafe } = useGSAP(
    () => {
      const root = containerRef.current
      if (!root) return

      const mark = (playback: Playback, scene?: Scene) => {
        root.dataset.playback = playback
        if (scene) root.dataset.scene = scene
      }

      const mm = gsap.matchMedia(root)
      mm.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          // The reduced-motion composition is rendered as plain markup instead.
          if (context.conditions?.reduceMotion) return

          const timeline = buildNetworkAutomationTimeline({
            root,
            layout: context.conditions?.desktop ? 'desktop' : 'mobile',
            onSceneChange: (scene) => mark('playing', scene),
            onComplete: () => {
              seenRef.current = true
              mark('complete')
            },
          })
          timelineRef.current = timeline
          // A rebuilt timeline starts paused, so its playback has to be decided here, not only in the
          // effect below: that one runs when resting changes, which a rebuild alone does not do.
          if (seenRef.current) {
            // The story has run to its end once: a new layout shows that end instead of playing again.
            timeline.progress(1, true)
            mark('complete', LAST_SCENE)
          } else if (restingRef.current) {
            timeline.pause(0)
            mark('resting', FIRST_SCENE)
          } else {
            timeline.play()
            mark('playing', FIRST_SCENE)
          }

          return () => {
            timeline.kill()
            if (timelineRef.current === timeline) timelineRef.current = null
          }
        },
      )

      return () => mm.revert()
    },
    { scope: containerRef },
  )

  // Until the observer reports for the first time, nothing is known to be in view.
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const inView = canObserve && (entry?.isIntersecting ?? false)
  const enoughToStart = inView && (entry?.intersectionRatio ?? 0) >= FIRST_PLAY_VISIBILITY
  // The first run waits for most of the stage; once it has begun, any part of it in view is enough.
  const resting = visibility !== 'visible' || (canObserve && !(begun ? inView : enoughToStart))

  useLayoutEffect(() => {
    if (!resting) setBegun(true)
    restingRef.current = resting
    const timeline = timelineRef.current
    if (!timeline) return
    if (resting) timeline.pause()
    // A story that has run to its end is not started again by scrolling back to it.
    else if (timeline.progress() < 1) timeline.play()
    if (timeline.progress() < 1 && containerRef.current) {
      containerRef.current.dataset.playback = resting ? 'resting' : 'playing'
    }
  }, [resting])

  const replay = contextSafe(() => {
    const timeline = timelineRef.current
    if (!timeline) return
    timeline.restart()
    if (containerRef.current) {
      containerRef.current.dataset.playback = 'playing'
      containerRef.current.dataset.scene = FIRST_SCENE
    }
  })

  return { containerRef, viewportRef, replay }
}
