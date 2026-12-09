import { defineConfig, devices } from '@playwright/test'

const PORT = 4173
const baseURL = `http://127.0.0.1:${PORT}`

// Runs in the Chrome installed on the machine, so `playwright install` is never needed.
// Spanish browser locale: the site detects it and defaults to Spanish, as the specs expect.
const use = { ...devices['Desktop Chrome'], baseURL, channel: 'chrome', locale: 'es-MX', trace: 'retain-on-failure' } as const

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  use,
  webServer: {
    command: `pnpm dev --port ${PORT} --strictPort --host 127.0.0.1`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: 'desktop', use: { ...use, viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...use, viewport: { width: 390, height: 844 } } },
  ],
})
