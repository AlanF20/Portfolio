import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Locator, type Page } from '@playwright/test'

/** The scenes in the order the story plays them. Each is also a label of the master timeline. */
const STORY = ['browser-init', 'monitoring', 'interception', 'data-transfer', 'dashboard', 'comparison']

/** When the story has come to rest, in milliseconds of the frozen clock (it ends at 13.45 s). */
const REST = 13_800

type Layout = 'desktop' | 'mobile'

interface SceneLog {
  heroDemoScenes: string[]
}

const demo = (page: Page) => page.getByTestId('hero-demo')
const part = (page: Page, name: string) => demo(page).locator(`[data-el="${name}"]`)
const layoutOf = (project: string): Layout => (project === 'mobile' ? 'mobile' : 'desktop')

/** Fully on screen: the timeline hides and reveals with opacity and visibility, never with display. */
async function expectShown(locator: Locator) {
  await expect(locator).toHaveCSS('visibility', 'visible')
  await expect(locator).toHaveCSS('opacity', '1')
}

async function expectHidden(locator: Locator) {
  await expect(locator).toHaveCSS('visibility', 'hidden')
}

/**
 * Opens the page with its clock paused, so the demo mounts on its very first frame and only moves
 * when a test advances the clock.
 *
 * The story waits for most of its stage to be in view, which on a phone it is not at load, so the
 * stage is scrolled into view and the test waits for the story to have begun. Browser callbacks and
 * React renders run on real tasks while the page's clock stands still: a test that advanced the
 * clock first could find the story starting seconds late.
 */
async function openFrozen(page: Page, { waitToPlay = true } = {}) {
  // A fixed moment with a wide margin: the clock keeps running between the two calls, and pausing
  // "in the past" is an error.
  await page.clock.install({ time: new Date('2026-01-01T12:00:00') })
  await page.clock.pauseAt(new Date('2026-01-01T12:10:00'))
  await page.goto('/')
  await expect(demo(page)).toBeVisible()
  if (!waitToPlay) return
  await demo(page).scrollIntoViewIfNeeded()
  await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
}

/** Clock in milliseconds of the story, advanced by absolute time so checkpoints read as moments. */
function clock(page: Page) {
  let elapsed = 0
  return async (to: number) => {
    await page.clock.runFor(to - elapsed)
    elapsed = to
  }
}

/** Notes every scene the demo announces, in order, from before the page has loaded. */
async function recordScenes(page: Page) {
  await page.addInitScript(() => {
    const log: string[] = []
    ;(window as unknown as SceneLog).heroDemoScenes = log
    const record = () => {
      const scene = document.querySelector('[data-testid="hero-demo"]')?.getAttribute('data-scene')
      if (scene && scene !== log.at(-1)) log.push(scene)
    }
    // The init script runs before <html> exists, so the document itself is observed.
    new MutationObserver(record).observe(document, {
      attributes: true,
      attributeFilter: ['data-scene'],
      subtree: true,
    })
  })
  return () => page.evaluate(() => (window as unknown as SceneLog).heroDemoScenes)
}

/** Walks the story from its first frame to rest, checking what is on screen at each scene boundary. */
async function expectStory(page: Page, layout: Layout) {
  const advance = clock(page)
  const source = part(page, 'browser-1')
  const dashboard = part(page, 'browser-2')

  await advance(100)
  await expect(demo(page)).toHaveAttribute('data-scene', 'browser-init')
  await expectHidden(source)
  await expectHidden(dashboard)
  await expectHidden(part(page, 'comparison-before'))

  await advance(3000)
  // Playwright signed in by itself: the form is filled and confirmed, the antenna panel has not opened.
  await expectShown(part(page, 'login-auth-ok'))
  await expectHidden(part(page, 'monitor-view'))
  await expectHidden(dashboard)

  await advance(5600)
  await expect(demo(page)).toHaveAttribute('data-scene', 'monitoring')
  await expectShown(source)
  await expectShown(part(page, 'monitor-view'))
  await expectHidden(part(page, 'login-view'))
  const readings = part(page, 'monitor-reading')
  await expect(readings).toHaveCount(6)
  for (const reading of await readings.all()) await expectShown(reading)
  // The antenna's emission arcs wake up once the panel is open.
  const arcs = part(page, 'antenna-arc')
  await expect(arcs).toHaveCount(2)
  for (const arc of await arcs.all()) await expectShown(arc)
  await expectHidden(dashboard)

  await advance(9000)
  await expect(demo(page)).toHaveAttribute('data-scene', 'interception')
  await expectShown(part(page, 'intercepted-badge'))
  await expectShown(part(page, 'parsed-badge'))
  // The response is fully parsed while the dashboard is still nowhere on screen.
  await expectHidden(dashboard)

  await advance(9150)
  await expect(demo(page)).toHaveAttribute('data-scene', 'data-transfer')
  await expectHidden(dashboard)

  await advance(REST)
  await expect(demo(page)).toHaveAttribute('data-scene', 'comparison')
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  await expectShown(dashboard)

  const metrics = part(page, 'dash-metric')
  await expect(metrics).toHaveCount(4)
  for (const metric of await metrics.all()) await expectShown(metric)
  const rows = part(page, 'dash-row')
  await expect(rows).toHaveCount(5)
  for (const row of await rows.all()) await expectShown(row)
  await expectShown(part(page, 'comparison-before'))
  await expectShown(part(page, 'comparison-after'))

  if (layout === 'desktop') {
    await expectShown(source)
    await expectHidden(part(page, 'inspector'))
    await expect(part(page, 'source-strip')).toBeHidden()
  } else {
    // Narrow screens show one view at a time: the strip names the source and the dashboard covers its window.
    await expect(part(page, 'source-strip')).toBeVisible()
    const covering = await source.evaluate((el) => {
      const box = el.getBoundingClientRect()
      return Boolean(document.elementFromPoint(box.left + box.width / 2, box.top + box.height * 0.7)?.closest('[data-el="browser-2"]'))
    })
    expect(covering, 'the dashboard is painted over the antenna window').toBe(true)
  }

  const [scrollWidth, viewport] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth])
  expect(scrollWidth).toBeLessThanOrEqual(viewport)
}

test('the hero demo autoplays once, in story order, and rests on the comparison', async ({ page }, testInfo) => {
  const readScenes = await recordScenes(page)
  await openFrozen(page)
  await expectStory(page, layoutOf(testInfo.project.name))
  expect(await readScenes()).toEqual(STORY)

  // Nothing loops or starts over while the visitor looks at the result, not even after the stage
  // leaves the viewport and comes back.
  await page.clock.runFor(4000)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  const scrollPage = (top: 'top' | 'bottom') =>
    page.evaluate((top) => {
      const y = top === 'top' ? 0 : document.documentElement.scrollHeight
      window.scrollTo({ top: y, behavior: 'instant' })
    }, top)
  await scrollPage('bottom')
  await page.clock.runFor(500)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  await scrollPage('top')
  await demo(page).scrollIntoViewIfNeeded()
  await page.clock.runFor(1500)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  await expect(demo(page)).toHaveAttribute('data-scene', 'comparison')
  expect(await readScenes()).toEqual(STORY)
})

test('a change of layout restarts a story still running, but never plays a finished one again', async ({ page }, testInfo) => {
  await openFrozen(page)
  const advance = clock(page)

  // Halfway through, the composition changes with the viewport: the story starts over in the new one.
  await advance(6000)
  await page.setViewportSize(testInfo.project.name === 'mobile' ? { width: 1440, height: 900 } : { width: 390, height: 844 })
  await demo(page).scrollIntoViewIfNeeded()
  await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
  await expect(demo(page)).toHaveAttribute('data-scene', 'browser-init')
  // The new timeline has its own zero, so it gets a whole run of clock from here.
  await page.clock.runFor(REST)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')

  // After it has run to its end, the same change only shows the end in the new composition.
  await page.setViewportSize(testInfo.project.name === 'mobile' ? { width: 390, height: 844 } : { width: 1440, height: 900 })
  await demo(page).scrollIntoViewIfNeeded()
  await page.clock.runFor(1500)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  await expect(demo(page)).toHaveAttribute('data-scene', 'comparison')
  await expectShown(part(page, 'browser-2'))
  await expectShown(part(page, 'comparison-after'))
})

test('the story waits for most of its stage to be in view before it plays for the first time', async ({ page }, testInfo) => {
  await openFrozen(page, { waitToPlay: false })
  if (layoutOf(testInfo.project.name) === 'desktop') {
    // The whole stage is in the first viewport: there is nothing to wait for.
    await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
    return
  }

  // On a phone the stage opens just above the fold, too little of it in view to begin.
  await expect(demo(page)).toHaveAttribute('data-playback', 'resting')
  await expect(demo(page)).toHaveAttribute('data-scene', 'browser-init')
  await page.clock.runFor(6000)
  await expectHidden(part(page, 'browser-1'))

  await demo(page).scrollIntoViewIfNeeded()
  await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
  await expectHidden(part(page, 'browser-1'))
  await expectStory(page, 'mobile')
})

test('replay restarts the story from the same first frame', async ({ page }, testInfo) => {
  await openFrozen(page)
  await clock(page)(REST)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')

  // Forced: on a frozen clock Playwright could never see the button settle before clicking it.
  await demo(page).getByRole('button').click({ force: true })
  await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
  await expect(demo(page)).toHaveAttribute('data-scene', 'browser-init')
  await expectHidden(part(page, 'browser-2'))
  await expectHidden(part(page, 'comparison-after'))

  await expectStory(page, layoutOf(testInfo.project.name))
})

test('switching language and theme halfway through leaves the story where it is', async ({ page }) => {
  await openFrozen(page)
  const advance = clock(page)
  await advance(9000)

  await page.getByRole('button', { name: 'EN', exact: true }).click({ force: true })
  await page.clock.runFor(50)
  await expect(demo(page)).toHaveAttribute('data-scene', 'interception')
  await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
  await expectHidden(part(page, 'browser-2'))

  await page.getByRole('button', { name: 'Switch to the light theme' }).click({ force: true })
  await advance(REST)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  await expectShown(part(page, 'browser-2'))
  await expect(page.locator('html')).not.toHaveClass(/dark/)

  // Exactly one status caption is on screen, and it follows the language.
  const visibleCaptions = await part(page, 'stage-caption').evaluateAll((captions) =>
    captions.filter((caption) => getComputedStyle(caption).visibility !== 'hidden').map((caption) => caption.textContent),
  )
  expect(visibleCaptions).toEqual(['Automation · Network monitoring'])
})

test('the demo rests in a hidden tab and picks up where it stopped', async ({ page }) => {
  await openFrozen(page)
  await page.clock.runFor(7000)

  // Headless Chrome keeps reporting "visible" for a background tab, so the visibility API is stood in for.
  const setVisibility = (state: string) =>
    page.evaluate((state) => {
      Object.defineProperty(document, 'visibilityState', { value: state, configurable: true })
      document.dispatchEvent(new Event('visibilitychange'))
    }, state)

  await setVisibility('hidden')
  await expect(demo(page)).toHaveAttribute('data-playback', 'resting')
  await page.clock.runFor(10_000)
  await expect(demo(page)).toHaveAttribute('data-scene', 'interception')
  await expectHidden(part(page, 'browser-2'))

  await setVisibility('visible')
  await expect(demo(page)).toHaveAttribute('data-playback', 'playing')
  await page.clock.runFor(REST - 7000)
  await expect(demo(page)).toHaveAttribute('data-playback', 'complete')
  await expectShown(part(page, 'browser-2'))
})

test('with reduced motion the demo rests on its closing composition, without a replay control', async ({ browser }, testInfo) => {
  const layout = layoutOf(testInfo.project.name)
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')

  await expect(demo(page)).toBeVisible()
  await expect(demo(page)).not.toHaveAttribute('data-scene', /.*/)
  await expect(demo(page).getByRole('button')).toHaveCount(0)
  await expect(demo(page)).toContainText('Datos de ejemplo')
  await expect(demo(page).locator('[data-el="inspector"]')).toHaveCount(0)
  await expect(demo(page).locator('[data-el="login-view"]')).toHaveCount(0)
  await expect(demo(page).locator('[data-el="dash-row"]')).toHaveCount(5)
  await expect(demo(page).locator('[data-el="browser-2"]')).toBeVisible()
  await expect(demo(page).locator('[data-el="comparison-after"]')).toBeVisible()

  if (layout === 'desktop') {
    await expect(demo(page).locator('[data-el="browser-1"]')).toBeVisible()
    await expect(demo(page).locator('[data-el="source-strip"]')).toBeHidden()
  } else {
    await expect(demo(page).locator('[data-el="browser-1"]')).toBeHidden()
    await expect(demo(page).locator('[data-el="source-strip"]')).toBeVisible()
  }

  await context.close()
})

/**
 * Static copies of the demo at given moments. axe needs a running clock, so the story is copied
 * frame by frame while frozen, and the clock only resumes once the copies exist.
 */
async function copyFrame(page: Page, index: number) {
  await page.evaluate((index) => {
    const live = document.querySelector<HTMLElement>('[data-testid="hero-demo"]')
    if (!live) return
    const frame = live.cloneNode(true) as HTMLElement
    frame.setAttribute('data-demo-frame', String(index))
    frame.style.display = 'none'
    live.before(frame)
  }, index)
}

// Mid-story frames are only on screen while frozen, so each is copied and audited as a still.
test.describe('accessibility of the animated demo', () => {
  for (const [theme, locale] of [
    ['dark', 'es'],
    ['light', 'en'],
  ] as const) {
    test(`has no automatic violations mid-story or at rest (${theme}, ${locale})`, async ({ page }) => {
      await page.addInitScript(
        ({ theme, locale }) => {
          window.localStorage.setItem('alanify:theme', JSON.stringify(theme))
          window.localStorage.setItem('alanify:locale', JSON.stringify(locale))
        },
        { theme, locale },
      )
      await openFrozen(page)
      await expect(page.locator('html')).toHaveAttribute('lang', locale)

      const advance = clock(page)
      await advance(9000)
      await copyFrame(page, 0)
      await advance(REST)
      await copyFrame(page, 1)

      await page.evaluate(() => {
        const live = document.querySelector<HTMLElement>('[data-testid="hero-demo"]')
        if (live) live.style.display = 'none'
      })
      await page.clock.resume()

      for (const index of [0, 1]) {
        await page.evaluate((index) => {
          for (const frame of document.querySelectorAll<HTMLElement>('[data-demo-frame]')) {
            frame.style.display = frame.dataset.demoFrame === String(index) ? '' : 'none'
          }
        }, index)
        const results = await new AxeBuilder({ page })
          .include(`[data-demo-frame="${index}"]`)
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
          .analyze()
        const violations = results.violations.map(
          (violation) =>
            `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(' ')).join(', ')})`,
        )
        expect(violations, index === 0 ? 'interception frame' : 'final frame').toEqual([])
      }
    })
  }
})
