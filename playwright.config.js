import { defineConfig } from '@playwright/test'
import { env } from 'node:process'

const baseURL = 'http://127.0.0.1:4196'

export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 45000,
  use: {
    baseURL,
    viewport: { width: 1440, height: 960 },
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', channel: env.PLAYWRIGHT_CHROMIUM_CHANNEL } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4196 --strictPort',
    url: baseURL,
  },
})
