import { defineConfig, devices } from '@playwright/test'

const PORTAL_PORT = 4173
const PWA_PORT = 4174

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'portal',
      testMatch: /portal\.spec\.ts|responsive-portal\.spec\.ts|evidence-f1\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${PORTAL_PORT}` },
    },
    {
      name: 'pwa',
      testMatch: /pwa\.spec\.ts|responsive-pwa\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${PWA_PORT}` },
    },
    {
      name: 'a11y',
      testMatch: /a11y\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: 'npm run preview:portal',
      port: PORTAL_PORT,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      command: 'npm run preview:web',
      port: PWA_PORT,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
})
