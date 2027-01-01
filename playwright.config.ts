import { defineConfig, devices } from '@playwright/test'

const url = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: url,
  },
  projects: [
    {
      name: 'chromium',
      // CHROME_PATH lets a machine with its own Chrome skip the browser download.
      use: { ...devices['Desktop Chrome'], launchOptions: { executablePath: process.env.CHROME_PATH } },
    },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: { command: 'pnpm preview', url, reuseExistingServer: !process.env.CI },
})
