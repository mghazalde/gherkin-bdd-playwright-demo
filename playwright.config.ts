import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// bddgen turns every .feature file into a Playwright spec in .features-gen,
// so the Gherkin scenarios run as normal Playwright tests.
const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: 'steps/*.ts',
});

export default defineConfig({
  testDir,
  timeout: 30_000,
  retries: 0,
  reporter: [
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    channel: 'chrome',
    headless: true,
    screenshot: 'only-on-failure',
  },
});
