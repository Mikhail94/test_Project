# CLAUDE.md

Playwright + TypeScript framework for UI, API and visual regression tests.
Projects: `practice`, `saucedemo`, `api`, `bookingOnline` (see `playwright.config.ts`).

## Commands

- Run a project: `npm run test:<project>` (`practice`, `saucedemo`, `api`, `bookingOnline`)
- Run one file: `npx playwright test <path> --project=<project>`
- Smoke only: `npx playwright test --grep @smoke`
- Type check: `npx tsc --noEmit`
- Report: `npm run test:report`

## Project layout

- `pageObjects/` — Page Object Model. One class per page, extends `BasePage`.
- `fixtures/fixtures.ts` — Playwright fixtures that create page objects and test data.
- `testData/` — user credentials (`users.ts`) and data factories (`*Factory.ts`).
- `schemas/` — Zod schemas for API responses.
- `tests/<project>/` — specs for each project. Setup files end in `.setup.ts`, specs in `.spec.ts`.
- `env.ts` and `.env` — environment values. Never hardcode secrets.

## Writing tests

1. **Use the POM.** Put selectors and page actions in `pageObjects/`, not in specs. Specs call page object methods and assert.
2. **Use fixtures.** Import `testMyFixtures as test` from `fixtures/fixtures.ts` for UI tests. For API tests that need auth or booking data, use `testApiFixtures`. Add a new fixture there instead of repeating setup in the spec.
3. **Use test data factories** from `testData/` for generated data. Do not hardcode unique values.
4. **Selectors:** prefer `getByRole`, `getByLabel`, `getByText`, `getByTestId`, or `[data-test="..."]` (used on saucedemo). Avoid XPath and brittle CSS chains.
5. **Waits:** rely on Playwright auto-waiting and web-first assertions (`await expect(locator).toHaveText(...)`). Never use `waitForTimeout`.
6. **Assertions must check the expected result from the test case.** A test without a meaningful assertion is not acceptable.
7. **Naming:** `test.describe` per feature, test titles describe behavior ("should show error with wrong password"). Put the test case ID in the title when one exists, e.g. `TC-12: ...`.
8. **Tags:** add `@smoke` to fast, critical tests. Smoke runs on every push.
9. **Data-driven cases:** use a `const` array and a `for` loop, as in `tests/practice/Login.spec.ts`.
10. **Visual tests:** use `toHaveScreenshot()`. Snapshots are stored per platform (`-win32`, `-linux`) and in `*-snapshots/`.
11. **API tests:** validate response bodies with Zod schemas from `schemas/`.
12. **Network mocks:** use `page.route()` with `route.fulfill()` only when the test needs a controlled response.

## Verification before finishing

1. Run the new test: `npx playwright test <file> --project=<project>`.
2. Run it at least 3 times with `--repeat-each=3` to check for flakiness.
3. Run `npx tsc --noEmit`.
4. Do not commit. Report the result to the user.

## Known inconsistencies (do not copy)

- `tests/practice/Login.spec.ts` contains commented-out code from an older style. Do not copy it.
- `pageObjects/LoginPagePractice.ts` holds two exports in one file (a messages constant class and the page class). Prefer one page class per file for new pages.
- `tests/api/booking.spec.ts` uses the built-in `request` fixture inline and chains GET calls within one test. That is acceptable for simple API checks, but reusable setup belongs in `testApiFixtures`.
