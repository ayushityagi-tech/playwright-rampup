import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';

// 1. Pick environment from command line (defaults to 'qa' if not specified)
const targetEnv = process.env.TEST_ENV || 'qa';

// 2. Load the matching .env file (e.g., .env.qa or .env.staging)
dotenv.config({ path: path.resolve(__dirname, `.env.${targetEnv}`) , quiet: true });

export default defineConfig({

  // retries: process.env.CI ? 1 : 0,
  // reporter: process.env.CI
  //   ? [['list'], ['blob']]
  //   : [['list'], ['html', { open: 'never' }]],


  testDir: './tests',           // Folder where Playwright looks for *.spec.ts files
  fullyParallel: true,          // Runs tests at the same time across multiple workers
  retries: 1,                   // Re-runs a failed test 1 time before marking it failed
  //reporter: 'html',            // Generates a visual HTML report after every run
  // 
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['allure-playwright', {
      environmentInfo: {
        Framework: 'Playwright',
        Browser: 'Chromium',
        Application: 'SauceDemo',
        OS: 'Windows',
      },
    }],
  ],            

  use: {

// 3. Set global baseURL from the loaded .env file
    baseURL: process.env.BASE_URL,
    //baseURL: 'https://www.saucedemo.com', // Lets you write `await page.goto('/')`
    trace: 'on-first-retry',              // Records a time-travel debug trace if a test retries
    screenshot: 'only-on-failure',        // Takes a PNG screenshot automatically if a test fails
    video: 'retain-on-failure',           // Saves a video recording only for failed tests
  },

  // Multi-browser configuration (Chromium, Firefox, WebKit)
 projects: [
    // 1. Runs auth.setup.ts first to generate user.json
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    use: { channel: 'chromium' },
    },
    

    // 2. Runs your normal tests ALREADY logged in!
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chromium',
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
 {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Mobile Safari',
      use: {
        ...devices['iPhone 15'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});