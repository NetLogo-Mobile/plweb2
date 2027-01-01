import { defineConfig, devices } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf-8'))
const devServerUrl = `http://127.0.0.1:${pkg.config.devPort}`
// Keep reporters and traces under scripts/tests/reports regardless of the launch directory.
const reportsDir = fileURLToPath(new URL('./reports/', import.meta.url))

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // These specs call the live community API; a couple of retries absorb transient
  // network timeouts without masking a deterministic failure (it fails all attempts).
  retries: process.env.CI ? 2 : 0,
  // The backend bans an IP that exceeds ~5 requests/second. Parallel workers share the
  // runner's egress IP, so run one at a time in CI to stay under the threshold.
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: join(reportsDir, 'playwright-report'), open: 'never' }],
    ['json', { outputFile: join(reportsDir, 'playwright-results.json') }],
  ],
  use: {
    baseURL: devServerUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  outputDir: join(reportsDir, 'test-results'),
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
    // Browser jobs receive the exact editor already built and type-checked in CI.
    command:
      process.env.PLWEB_PREBUILT_EDITOR === '1'
        ? 'npm exec -- vite --host 127.0.0.1'
        : 'npm run dev -- --host 127.0.0.1',
    cwd: fileURLToPath(new URL('../../', import.meta.url)),
    url: devServerUrl,
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
})
