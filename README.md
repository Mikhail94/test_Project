# Playwright Test Automation Framework

Learning project built to practice real-world QA automation patterns with Playwright and TypeScript — now structured close to how a production framework would look.

## Tech Stack

- **Framework:** Playwright + TypeScript
- **Schema validation:** Zod
- **CI/CD:** GitHub Actions (smoke tests on push, full regression on a nightly schedule)
- **Patterns:** Page Object Model, fixture composition, worker-scoped fixtures, factory functions for test data

## What's Covered

| Project | Target | Type |
|---|---|---|
| `practice` | practicetestautomation.com | UI |
| `saucedemo` | saucedemo.com | UI (auth setup / storageState) |
| `api` | restful-booker.herokuapp.com | API (CRUD, auth, schema validation) |
| `bookingOnline` | automationintesting.online | UI + API, visual regression |

- API testing: full CRUD suite, auth flows, runtime schema validation with Zod
- Network mocking with `page.route()` / `route.fulfill()`
- Visual regression testing (`toHaveScreenshot()`)
- Environment-based test data (`.env`) with lazy-loaded config
- Tagged smoke tests (`--grep @smoke`) for fast CI feedback

## Getting Started

```bash
npm ci
npx playwright install --with-deps
```

Create a `.env` file in the project root based on `.env.example`.

## Running Tests

```bash
npm run test:practice
npm run test:saucedemo
npm run test:api
npm run test:bookingOnline
npm run test:report   # open last HTML report
```

## CI/CD

GitHub Actions runs:
- **Smoke tests** on every push to `main` and daily at 07:00 UTC
- **Full regression suite** daily at 19:00 UTC

Test artifacts (traces, screenshots) are uploaded on failure for debugging.

## License

MIT