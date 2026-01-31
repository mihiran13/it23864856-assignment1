import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 2, // Retry failed tests
  workers: 1,
  timeout: 90000, // Increase to 90 seconds
  
  reporter: [['html'], ['list']],

  use: {
    baseURL: 'https://www.swifttranslator.com/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 20000, // Increase action timeout
    navigationTimeout: 60000, // Increase navigation timeout
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});