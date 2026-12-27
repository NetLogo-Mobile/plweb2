import { defineConfig, devices } from '@playwright/test'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf-8'))
const devServerUrl = `http://127.0.0.1:${pkg.config.devPort}`

function getCiWorkers(): number | undefined {
  if (!process.env.CI) return undefined
  const raw = process.env.PLWEB_E2E_WORKERS
  if (!raw) return 1
  const workers = Number(raw)
  if (!Number.isInteger(workers) || workers < 1) {
    throw new Error(`PLWEB_E2E_WORKERS must be a positive integer, got: ${raw}`)
  }
  return workers
}

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // These specs call the live community API; a couple of retries absorb transient
  // network timeouts without masking a deterministic failure (it fails all attempts).
  retries: process.env.CI ? 2 : 0,
  // CI defaults to one worker because workers share the runner's egress IP. The
  // explicit override is only for controlled Global-API concurrency experiments.
  workers: getCiWorkers(),
  reporter: [
    ['list'],
    ['html', { outputFolder: 'scripts/tests/reports/playwright-report', open: 'never' }],
    ['json', { outputFile: 'scripts/tests/reports/playwright-results.json' }],
  ],
  use: {
    baseURL: devServerUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  outputDir: 'reports/test-results',
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
          ? { launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } }
          : {}),
      },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    url: devServerUrl,
    reuseExistingServer: true,
    timeout: 60000,
  },
})
