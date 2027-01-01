import { defineConfig, devices } from '@playwright/test'

const url = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: url,
    // Lets a machine with its own Chrome skip the browser download.
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: { command: 'pnpm preview', url, reuseExistingServer: !process.env.CI },
})
