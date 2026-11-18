import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Playwright runs only browser tests. Jest tests use the .test.ts suffix.
  testMatch: '**/*.spec.ts',
  reporter: [['html', { outputFolder: 'playwright-report' }]],
  use: {
    baseURL: 'http://localhost:3000',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
    timeout: 120000,
  },
});
