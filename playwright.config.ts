import { defineConfig, devices } from '@playwright/test';
import { environment } from './src/config/environment';

const isCI = Boolean(process.env.CI);
const configuredWorkers = process.env.CI_WORKERS
  ? Number.parseInt(process.env.CI_WORKERS, 10)
  : undefined;

if (configuredWorkers !== undefined && (!Number.isInteger(configuredWorkers) || configuredWorkers < 1)) {
  throw new Error('CI_WORKERS must be a positive integer.');
}

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? (configuredWorkers ?? 2) : undefined,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-html', open: 'never' }],
    ['allure-playwright', { resultsDir: 'reports/allure-results' }],
  ],
  use: {
    baseURL: environment.baseURL,
    headless: environment.headless,
    storageState: process.env.STORAGE_STATE || undefined,
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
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
});
