import { defineConfig, devices } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
    fs.readFileSync(envFile, 'utf8')
        .split('\n')
        .filter((line: string) => line.trim() && !line.startsWith('#'))
        .forEach((line: string) => {
            const idx = line.indexOf('=');
            if (idx > 0) {
                const key = line.substring(0, idx).trim();
                const value = line.substring(idx + 1).trim();
                process.env[key] ??= value;
            }
        });
}

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
    testDir: './tests',
    /* Run tests in files in parallel */
    fullyParallel: true,
    /* Fail the build on CI if you accidentally left test.only in the source code. */
    forbidOnly: !!process.env.CI,
    /* Retry on CI only */
    retries: process.env.CI ? 2 : 1,
    /* Opt out of parallel tests on CI. */
    workers: process.env.CI ? 1 : undefined,
    // workers: 5,
    /* Reporter to use. See https://playwright.dev/docs/test-reporters */
    reporter: 'html',
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        /* Base URL to use in actions like `await page.goto('')`. */
        // baseURL: 'http://localhost:3000',

        /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'practice',
            testDir: './tests/practice',
            use: {
                ...devices['Desktop Chrome'],
                baseURL: 'https://practicetestautomation.com',
            },
        },
        {
            name: 'saucedemo-setup',
            testDir: './tests/saucedemo',
            testMatch: /auth\.setup\.ts/,
            use: {
                baseURL: 'https://www.saucedemo.com',
            },
        },
        {
            name: 'saucedemo',
            testDir: './tests/saucedemo',
            testMatch: /.*\.spec\.ts/,
            use: {
                ...devices['Desktop Chrome'],
                baseURL: 'https://www.saucedemo.com',
                storageState: '.auth/user.json',
            },
            dependencies: ['saucedemo-setup'],
        },
        {
            name: 'api',
            testDir: './tests/api',
            use: {
                baseURL: 'https://restful-booker.herokuapp.com',
            },
        },
        {
            name: 'bookingOnline-setup',
            testDir: './tests/bookingOnline',
            testMatch: /.*\.setup\.ts/,
            use: {
                baseURL: 'https://automationintesting.online',
            },
        },
        {
            name: 'bookingOnline',
            testDir: './tests/bookingOnline',
            testMatch: /.*\.spec\.ts/,
            use: {
                ...devices['Desktop Chrome'],
                baseURL: 'https://automationintesting.online',
                storageState: '.auth/admin.json',
            },
            dependencies: ['bookingOnline-setup'],
        },

        // {
        //   name: 'firefox',
        //   use: { ...devices['Desktop Firefox'] },
        // },

        // {
        //   name: 'webkit',
        //   use: { ...devices['Desktop Safari'] },
        // },

        /* Test against mobile viewports. */
        // {
        //   name: 'Mobile Chrome',
        //   use: { ...devices['Pixel 5'] },
        // },
        // {
        //   name: 'Mobile Safari',
        //   use: { ...devices['iPhone 12'] },
        // },

        /* Test against branded browsers. */
        // {
        //   name: 'Microsoft Edge',
        //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
        // },
        // {
        //   name: 'Google Chrome',
        //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
        // },
    ],

    /* Run your local dev server before starting the tests */
    // webServer: {
    //   command: 'npm run start',
    //   url: 'http://localhost:3000',
    //   reuseExistingServer: !process.env.CI,
    // },
});