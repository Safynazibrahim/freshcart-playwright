import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Run test files one after another (easier to debug and explain at the beginning)
  fullyParallel: false,
  workers: 1,

  // Fail the build if someone leaves test.only in the code (useful in CI)
  forbidOnly: !!process.env.CI,

  // Retry once on failure because the site and the public API are sometimes slow
  retries: 1,

  // Give every test up to 60 seconds (the API is hosted on a free server)
  timeout: 60_000,
  expect: { timeout: 10_000 },

  // "html" gives us the nice report, "list" prints a line per test in the terminal
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    // Trailing slash matters: page.goto('login') becomes .../fresh/login
    baseURL: 'https://safynazibrahim.github.io/fresh/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // Chromium only (we removed Firefox and WebKit on purpose)
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});