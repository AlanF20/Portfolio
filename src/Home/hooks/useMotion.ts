import { useReducedMotion } from '@mantine/hooks'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const ENTER_AT = 'top 90%'

/**
 * Section entrances, each played once: only a heading rises a few pixels, and lists and rows never
 * animate, so the one travelling element on the page stays the telemetry marker. Content is visible by default.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const root = ref.current
    if (!root || reducedMotion) return
    const leads = gsap.utils.toArray<HTMLElement>('[data-reveal="lead"]', root)
    if (leads.length === 0) return

    const context = gsap.context(() => {
      leads.forEach((lead, index) => {
        gsap.from(lead, {
          opacity: 0,
          y: 10,
          duration: 0.6,
          ease: 'power3.out',
          delay: index * 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: lead, start: ENTER_AT, once: true },
        })
      })
    }, root)

    return () => {
      context.revert()
    }
  }, [reducedMotion])

  return ref
}

/** The hero's one authored entrance: the name rises out of its line, then the rest follows. */
export function useHeroIntro<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reducedMotion) return

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('[data-intro="line"]', { yPercent: 70, opacity: 0, duration: 0.7, stagger: 0.08 })
        .from('[data-intro="follow"]', { y: 10, opacity: 0, duration: 0.4, stagger: 0.06 }, 0.25)
    }, root)

    return () => {
      context.revert()
    }
  }, [reducedMotion])

  return ref
}
