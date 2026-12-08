import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const SECTIONS = ['logros', 'experiencia', 'proyectos', 'habilidades', 'formacion', 'contacto']

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await expect(page.locator('h1')).toContainText('Flores')
})

test('renders every section in order, in Spanish and in the dark theme by default', async ({ page }) => {
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page.locator('html')).toHaveClass(/dark/)
  const ids = await page.locator('main section').evaluateAll((sections) => sections.map((s) => s.id))
  expect(ids).toEqual(['inicio', ...SECTIONS])
  await expect(page.getByRole('heading', { level: 2, name: 'Logros destacados' })).toBeVisible()
})

test('the page never scrolls sideways', async ({ page }) => {
  const sizes = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth])
  expect(sizes[0]).toBeLessThanOrEqual(sizes[1])
})

test('switching to English changes the interface, the document language and survives a reload', async ({ page }) => {
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 2, name: 'Selected results' })).toBeVisible()
  await expect(page).toHaveTitle(/Systems Engineer/)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('switching to the light theme survives a reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Cambiar al tema claro' }).click()
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await expect(page.getByRole('button', { name: 'Cambiar al tema oscuro' })).toBeVisible()
})

test('every navigation link points to an existing section', async ({ page }) => {
  const hrefs = await page.locator('header nav a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href') ?? ''),
  )
  expect(hrefs.length).toBeGreaterThan(0)
  for (const href of hrefs) {
    await expect(page.locator(href)).toHaveCount(1)
  }
})

test('project rows with a case study expand and collapse from the keyboard', async ({ page }) => {
  const first = page.locator('#proyectos details').first()
  await expect(first).not.toHaveAttribute('open', '')
  await first.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(first).toHaveAttribute('open', '')
  await expect(first.getByText('Impacto')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(first).not.toHaveAttribute('open', '')
})

test('with reduced motion the telemetry marker stays still while the readings still change', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  const marker = page.locator('[role="img"] span.rounded-full.bg-accent.opacity-0')
  const device = page.locator('[role="img"] p.font-mono').first()
  await expect(device).toContainText('ANT-042')
  await page.waitForTimeout(1500)
  expect(await marker.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
  await expect(device).toContainText('ANT-017', { timeout: 10_000 })
  await context.close()
})

// Contrast is measured with reduced motion so no element is caught mid-fade.
test.describe('accessibility', () => {
  test.use({ reducedMotion: 'reduce' })

  for (const [theme, language] of [
    ['dark', 'es'],
    ['light', 'en'],
  ] as const) {
    test(`has no automatic violations (${theme}, ${language})`, async ({ page }) => {
      test.slow()
      if (theme === 'light') {
        await page.getByRole('button', { name: 'Cambiar al tema claro' }).click()
      }
      if (language === 'en') {
        await page.getByRole('button', { name: 'EN', exact: true }).click()
      }
      await expect(page.locator('html')).toHaveAttribute('lang', language)
      for (const id of ['', ...SECTIONS]) {
        if (id) await page.locator(`#${id}`).scrollIntoViewIfNeeded()
        await page.waitForTimeout(400)
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
          .analyze()
        const violations = results.violations.map((violation) => `${violation.id}: ${violation.help}`)
        expect(violations, `section #${id || 'inicio'}`).toEqual([])
      }
    })
  }
})
