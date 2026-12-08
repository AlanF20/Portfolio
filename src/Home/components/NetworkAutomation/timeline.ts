import { gsap } from 'gsap'

/** `desktop` keeps both windows side by side; `mobile` shows one view at a time. */
export type ExperienceLayout = 'desktop' | 'mobile'

/** The six scenes of the story, in order. Each one is also a label of the master timeline. */
export type Scene =
  | 'browser-init'
  | 'monitoring'
  | 'interception'
  | 'data-transfer'
  | 'dashboard'
  | 'comparison'

export const SCENES: readonly Scene[] = [
  'browser-init',
  'monitoring',
  'interception',
  'data-transfer',
  'dashboard',
  'comparison',
]

export const FIRST_SCENE: Scene = 'browser-init'
export const LAST_SCENE: Scene = SCENES[SCENES.length - 1]

/**
 * Where each scene starts, in seconds. The story waits for the hero's own entrance, which lands the
 * panel at 0.83 s. The dashboard takes the stage as the last packet lands: on desktop the packets
 * cross the whole gap, on mobile a short lane, so it follows sooner there.
 */
const sceneStart = (layout: ExperienceLayout): Record<Scene, number> => ({
  'browser-init': 0.9,
  monitoring: 3.15,
  interception: 5.7,
  'data-transfer': 9.1,
  dashboard: layout === 'desktop' ? 10.75 : 10.4,
  comparison: 12.8,
})

/** Browser 1 opens centered, taking this share of the stage. */
const OPEN_PERCENT = 48
const OPEN_WIDTH = `${OPEN_PERCENT}%`
const DOCKED_WIDTH = '36%'

/** As a share of its own width: (100 - 48) / 2 % of the stage. */
const CENTERED_OFFSET = ((100 - OPEN_PERCENT) / 2 / OPEN_PERCENT) * 100

interface NetworkAutomationTimelineOptions {
  root: HTMLElement
  layout: ExperienceLayout
  onSceneChange: (scene: Scene) => void
  onComplete: () => void
}

/**
 * Builds the single master timeline for the network automation story.
 *
 * The initial state is applied with `gsap.set` before the timeline exists, outside it: every tween
 * then records that state as its start, so `restart()` returns to exactly the same frame. Browser 2
 * stays hidden until the `config` response is parsed and its data has started to travel. Where one
 * full view replaces another, the old one leaves before the new one arrives — or, when Browser 2
 * takes the stage over Browser 1 on mobile, wipes up opaque via `clip-path` — so no two views are
 * ever read through each other.
 */
export function buildNetworkAutomationTimeline({
  root,
  layout,
  onSceneChange,
  onComplete,
}: NetworkAutomationTimelineOptions): gsap.core.Timeline {
  const desktop = layout === 'desktop'
  const sceneStartAt = sceneStart(layout)
  const find = (name: string): HTMLElement[] => Array.from(root.querySelectorAll(`[data-el="${name}"]`))
  const first = (name: string): HTMLElement[] => find(name).slice(0, 1)

  const captions = find('stage-caption')
  const fields = find('login-field')
  const carets = find('login-caret')
  const bridgeWidth = root.querySelector('[data-el="bridge"]')?.clientWidth ?? 0
  const laneWidth = root.querySelector('[data-el="strip-lane"]')?.clientWidth ?? 0

  // ── Initial state ─────────────────────────────────────────────────────────
  gsap.set(captions, { autoAlpha: 0, y: 4 })
  gsap.set(captions.slice(0, 1), { autoAlpha: 1, y: 0 })

  gsap.set(first('browser-1'), { autoAlpha: 0, y: 12, xPercent: desktop ? CENTERED_OFFSET : 0 })
  gsap.set(first('browser-1-url'), { autoAlpha: 1 })
  gsap.set(first('browser-1-url-next'), { autoAlpha: 0 })
  gsap.set(first('browser-1-progress'), { scaleX: 0, autoAlpha: 1 })
  gsap.set(fields, { clipPath: 'inset(0 100% 0 0)' })
  gsap.set(carets, { autoAlpha: 0, x: 0 })
  gsap.set(first('login-submit'), { scale: 1 })
  gsap.set(first('login-auth-ok'), { autoAlpha: 0, y: 3 })

  gsap.set(first('monitor-view'), { autoAlpha: 0 })
  gsap.set(first('monitor-head'), { autoAlpha: 0, y: 4 })
  gsap.set(first('monitor-status'), { autoAlpha: 0 })
  gsap.set(find('antenna-arc'), { autoAlpha: 0.2 })
  gsap.set(find('monitor-reading'), { autoAlpha: 0, x: -4 })
  gsap.set(first('captured-pill'), { autoAlpha: 0 })

  gsap.set(first('inspector'), { autoAlpha: 0, x: desktop ? 14 : 0, y: desktop ? 0 : 10 })
  gsap.set(find('inspector-request'), { autoAlpha: 0 })
  gsap.set(first('inspector-target'), { autoAlpha: 0 })
  gsap.set(first('intercepted-badge'), { autoAlpha: 0, scale: 0.8 })
  gsap.set(first('payload-section'), { autoAlpha: 0 })
  gsap.set(find('payload-field'), { autoAlpha: 0 })
  gsap.set(find('parse-step'), { autoAlpha: 0 })
  gsap.set(first('parsed-badge'), { autoAlpha: 0 })

  gsap.set(first('bridge-line'), { scaleX: 0 })
  gsap.set(find('bridge-packet'), { autoAlpha: 0, x: 0 })
  gsap.set(first('gap-arrow'), { autoAlpha: 0 })
  gsap.set(first('source-strip'), { autoAlpha: 0, y: -6 })
  gsap.set(first('strip-line'), { scaleX: 0 })
  gsap.set(find('strip-packet'), { autoAlpha: 0, x: 0 })

  gsap.set(
    first('browser-2'),
    desktop ? { autoAlpha: 0, y: 10 } : { autoAlpha: 0, y: 0, clipPath: 'inset(100% 0 0 0)' },
  )
  gsap.set(first('browser-2-progress'), { scaleX: 0, autoAlpha: 1 })
  gsap.set(first('dash-head'), { autoAlpha: 0 })
  gsap.set(find('dash-metric'), { autoAlpha: 0, y: 6 })
  gsap.set(find('dash-row'), { autoAlpha: 0, y: 5 })

  gsap.set(
    [
      ...first('comparison-before'),
      ...first('comparison-arrow'),
      ...first('comparison-after'),
    ],
    { autoAlpha: 0, y: 5 },
  )

  // ── Master timeline ───────────────────────────────────────────────────────
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.out', duration: 0.3 },
    onComplete,
  })

  SCENES.forEach((scene) => {
    tl.addLabel(scene, sceneStartAt[scene])
    tl.call(() => onSceneChange(scene), undefined, scene)
  })

  /** Hands the status strip from one scene's caption to the next: one fades out before the other rises. */
  const swapCaption = (from: number, at: string) => {
    const next = captions[from + 1]
    tl.to(captions.slice(from, from + 1), { autoAlpha: 0, y: -4, duration: 0.14, ease: 'power2.in' }, at)
    if (next) {
      tl.fromTo(
        next,
        { autoAlpha: 0, y: 4 },
        { autoAlpha: 1, y: 0, duration: 0.24, ease: 'power2.out', immediateRender: false },
        `${at}+=0.14`,
      )
    }
  }

  /** Reveals a field left to right in even steps, the caret keeping pace with it. */
  const typeIn = (field: number, at: number, duration: number) => {
    const start = `browser-init+=${at}`
    const steps = `steps(${Math.round(duration * 26)})`
    const caret = carets.slice(field, field + 1)
    tl.to(caret, { autoAlpha: 1, duration: 0.06, ease: 'none' }, start)
    tl.to(fields.slice(field, field + 1), { clipPath: 'inset(0 0% 0 0)', duration, ease: steps }, start)
    tl.to(
      caret,
      {
        x: (_index: number, target: Element) => (target.previousElementSibling as HTMLElement | null)?.offsetWidth ?? 0,
        duration,
        ease: steps,
      },
      start,
    )
    tl.to(caret, { autoAlpha: 0, duration: 0.06, ease: 'none' }, `browser-init+=${(at + duration).toFixed(2)}`)
  }

  /** A packet travels from the start of its line until its far end meets the line's end. */
  const reach = (packet: HTMLElement, line: number) => Math.max(8, line - packet.offsetWidth)

  /** Sends packets along a line one after the next: each fades in, travels and fades out as it lands. */
  const sendPackets = (packets: HTMLElement[], line: number, at: number, travel: number, gap: number) => {
    packets.forEach((packet, index) => {
      const start = `data-transfer+=${(at + index * gap).toFixed(2)}`
      const end = `data-transfer+=${(at + index * gap + travel - 0.12).toFixed(2)}`
      tl.to(packet, { autoAlpha: 1, duration: 0.1, ease: 'none' }, start)
      tl.to(packet, { x: () => reach(packet, line), duration: travel, ease: 'power1.inOut' }, start)
      tl.to(packet, { autoAlpha: 0, duration: 0.12, ease: 'none' }, end)
    })
  }

  // ── Scene 1 — Browser Initialization ──────────────────────────────────────
  tl.to(first('browser-1'), { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 'browser-init')
  tl.to(first('browser-1-progress'), { scaleX: 1, duration: 0.55, ease: 'power2.inOut' }, 'browser-init+=0.05')
  tl.to(first('browser-1-progress'), { autoAlpha: 0, duration: 0.2, ease: 'none' }, 'browser-init+=0.62')

  typeIn(0, 0.55, 0.42)
  typeIn(1, 1.08, 0.34)

  tl.to(first('login-submit'), { scale: 0.96, duration: 0.1, ease: 'power2.in' }, 'browser-init+=1.55')
  tl.to(first('login-submit'), { scale: 1, duration: 0.12, ease: 'power2.out' }, 'browser-init+=1.65')
  tl.to(first('login-auth-ok'), { autoAlpha: 1, y: 0, duration: 0.25 }, 'browser-init+=1.78')

  // ── Scene 2 — Ubiquiti Monitoring Interface ───────────────────────────────
  swapCaption(0, 'monitoring')

  tl.fromTo(
    first('browser-1-progress'),
    { scaleX: 0, autoAlpha: 1 },
    { scaleX: 1, duration: 0.45, ease: 'power2.inOut', immediateRender: false },
    'monitoring',
  )
  tl.to(first('browser-1-progress'), { autoAlpha: 0, duration: 0.2, ease: 'none' }, 'monitoring+=0.5')
  tl.to(first('browser-1-url'), { autoAlpha: 0, duration: 0.15, ease: 'power1.in' }, 'monitoring+=0.35')
  tl.to(first('browser-1-url-next'), { autoAlpha: 1, duration: 0.2 }, 'monitoring+=0.42')

  // The sign-in page is gone before the monitoring panel shows through.
  tl.to(first('login-view'), { autoAlpha: 0, y: -6, duration: 0.22, ease: 'power2.in' }, 'monitoring+=0.3')
  tl.to(first('monitor-view'), { autoAlpha: 1, duration: 0.25, ease: 'power2.out' }, 'monitoring+=0.53')
  tl.to(first('monitor-head'), { autoAlpha: 1, y: 0, duration: 0.35 }, 'monitoring+=0.53')
  tl.to(first('monitor-status'), { autoAlpha: 1, duration: 0.25 }, 'monitoring+=0.7')
  tl.to(find('antenna-arc'), { autoAlpha: 1, duration: 0.3, stagger: 0.09, ease: 'power1.out' }, 'monitoring+=0.7')
  tl.to(find('monitor-reading'), { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.08 }, 'monitoring+=0.8')

  // ── Scene 3 — Network Inspection and Interception ─────────────────────────
  swapCaption(1, 'interception')

  if (desktop) {
    // Browser 1 narrows and docks left to make room for the inspector. Width is animated on purpose:
    // a transform scale would shrink its text below legibility.
    tl.fromTo(
      first('browser-1'),
      { width: OPEN_WIDTH, xPercent: CENTERED_OFFSET },
      { width: DOCKED_WIDTH, xPercent: 0, duration: 0.6, ease: 'power3.inOut', immediateRender: false },
      'interception',
    )
    tl.to(first('inspector'), { autoAlpha: 1, x: 0, duration: 0.5 }, 'interception+=0.35')
  } else {
    // One view at a time: the window has left before the inspector arrives.
    tl.to(first('browser-1'), { autoAlpha: 0, y: -8, duration: 0.22, ease: 'power2.in' }, 'interception')
    tl.to(first('inspector'), { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 'interception+=0.24')
  }

  tl.to(find('inspector-request'), { autoAlpha: 1, duration: 0.22, stagger: 0.2 }, 'interception+=0.45')
  tl.to(first('inspector-target'), { autoAlpha: 1, duration: 0.25 }, 'interception+=1')
  tl.to(
    first('intercepted-badge'),
    { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(1.6)' },
    'interception+=1.2',
  )
  tl.to(first('payload-section'), { autoAlpha: 1, duration: 0.2 }, 'interception+=1.3')
  tl.to(find('payload-field'), { autoAlpha: 1, duration: 0.2, stagger: 0.09 }, 'interception+=1.5')
  tl.to(find('parse-step'), { autoAlpha: 1, duration: 0.22, stagger: 0.15 }, 'interception+=1.7')
  tl.to(first('parsed-badge'), { autoAlpha: 1, duration: 0.3 }, 'interception+=2.65')
  tl.to(first('captured-pill'), { autoAlpha: 1, duration: 0.25 }, 'interception+=2.7')

  // ── Scene 4 — Data Transfer ───────────────────────────────────────────────
  swapCaption(2, 'data-transfer')

  if (desktop) {
    tl.to(first('inspector'), { autoAlpha: 0, x: 12, duration: 0.35, ease: 'power2.in' }, 'data-transfer')
    tl.to(first('bridge-line'), { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 'data-transfer+=0.15')
    sendPackets(find('bridge-packet'), bridgeWidth, 0.3, 0.75, 0.26)
    tl.to(first('gap-arrow'), { autoAlpha: 1, duration: 0.3 }, 'data-transfer+=1.0')
  } else {
    // The inspector gives way to Browser 1 again, under a strip that names what was captured. The
    // data is seen leaving that panel; the dashboard then rises over it.
    tl.to(first('inspector'), { autoAlpha: 0, y: -8, duration: 0.3, ease: 'power2.in' }, 'data-transfer')
    tl.to(first('source-strip'), { autoAlpha: 1, y: 0, duration: 0.3 }, 'data-transfer+=0.25')
    tl.to(first('browser-1'), { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' }, 'data-transfer+=0.3')
    tl.to(first('strip-line'), { scaleX: 1, duration: 0.35, ease: 'power2.out' }, 'data-transfer+=0.3')
    sendPackets(find('strip-packet'), laneWidth, 0.35, 0.5, 0.2)
  }

  // ── Scene 5 — Custom Dashboard Materialization ────────────────────────────
  // Starts as the last packet lands: the dashboard exists because the data arrived.
  swapCaption(3, 'dashboard')

  if (desktop) {
    tl.to(first('browser-2'), { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 'dashboard')
  } else {
    // Opaque clip-path wipe over Browser 1 so the two mock windows never print through each other.
    tl.set(first('browser-2'), { autoAlpha: 1 }, 'dashboard')
    tl.to(first('browser-2'), { clipPath: 'inset(0% 0 0 0)', duration: 0.5, ease: 'power3.out' }, 'dashboard')
  }
  tl.to(first('browser-2-progress'), { scaleX: 1, duration: 0.45, ease: 'power2.inOut' }, 'dashboard+=0.1')
  tl.to(first('browser-2-progress'), { autoAlpha: 0, duration: 0.2, ease: 'none' }, 'dashboard+=0.58')
  tl.to(first('dash-head'), { autoAlpha: 1, duration: 0.25 }, 'dashboard+=0.35')
  tl.to(find('dash-metric'), { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.09 }, 'dashboard+=0.45')
  tl.to(find('dash-row'), { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.11 }, 'dashboard+=0.9')

  // ── Scene 6 — Final Comparison ────────────────────────────────────────────
  swapCaption(4, 'comparison')

  tl.to(first('comparison-before'), { autoAlpha: 1, y: 0, duration: 0.35 }, 'comparison')
  tl.to(first('comparison-arrow'), { autoAlpha: 1, y: 0, duration: 0.3 }, 'comparison+=0.2')
  tl.to(first('comparison-after'), { autoAlpha: 1, y: 0, duration: 0.35 }, 'comparison+=0.3')

  return tl
}
