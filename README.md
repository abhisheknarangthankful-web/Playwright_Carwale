# CarWale Playwright TypeScript Framework

A maintainable Playwright Test framework for read-only UI checks of the public CarWale website. It uses TypeScript, Playwright fixtures, Page Object Model (POM), JSON test data, structured logging, screenshots/traces on failure, Allure reporting, and GitHub Actions.

The sample suite checks the public homepage, car search input, New Cars and Used Cars sections, News and User Reviews destinations, city-based used-car listings, model/city on-road pricing, sell-car entry, and valuation entry. It does not submit leads, create listings, or use a fabricated login flow.

## Prerequisites

- Node.js 20 or later and npm.
- Java 21 or later to generate/open Allure reports.
- Playwright browser binaries for the browsers you intend to run.

## Installation

```powershell
npm ci
npx playwright install
Copy-Item .env.example .env
```

By default, the smoke suite targets `https://www.carwale.com` and performs read-only navigation and search-input checks. Do not point tests that perform writes at production. Use synthetic data and a test environment for future form-submission tests.

## Running tests

```powershell
# Run all tests in Chromium, Firefox, and WebKit
npm test

# Run only tests tagged @smoke
npm run test:smoke

# Run in headed mode
npm run test:headed

# Run in Playwright UI mode
npm run test:ui

# Run only Chromium
npm run test:chromium

# Run one spec or test by title
npx playwright test tests/smoke/homepage.spec.ts
npx playwright test --grep "accepts a model name"

# Type-check the project
npm run typecheck
```

Use `--project=chromium`, `--project=firefox`, or `--project=webkit` to choose a browser. Use `--headed` for a visible browser or `--debug` to launch the Playwright debugger. If a browser binary is missing, install it with `npx playwright install chromium` or install all configured browsers with `npx playwright install`.

## Environment configuration

The framework supports `dev`, `qa`, `staging`, and `prod`. Set values through environment variables or dotenv files; process environment variables take precedence. Create `.env.qa`, `.env.staging`, etc. for local environment-specific configuration, or set `BASE_URL` directly.

Example `.env.qa`:

```dotenv
TEST_ENV=qa
QA_BASE_URL=https://qa.example.invalid
HEADLESS=true
LOG_LEVEL=info
```

Replace the example host with an approved test environment. Set `TEST_ENV=qa` and `QA_BASE_URL` in the CI secret/variable settings rather than committing private environment details. For `dev`, `qa`, and `staging`, a base URL is required. `prod` defaults to the public CarWale host if no URL is provided.

Optional configuration:

| Variable | Purpose | Default |
|---|---|---|
| `TEST_ENV` | Environment name: `dev`, `qa`, `staging`, or `prod` | `prod` |
| `BASE_URL` | Explicit base URL override | Environment-specific URL |
| `DEV_BASE_URL`, `QA_BASE_URL`, `STAGING_BASE_URL`, `PROD_BASE_URL` | Environment-specific base URL | CarWale public host for `prod` |
| `HEADLESS` | Browser mode (`true` or `false`) | `true` |
| `CI_WORKERS` | Worker count in CI | `2` |
| `LOG_LEVEL` | Pino log level | `info` |
| `STORAGE_STATE` | Optional path to an approved Playwright storage-state file | Unset |

Environment-specific `.env.<name>` values override defaults from `.env`; variables supplied by the process (including CI settings) take precedence over dotenv files. `BASE_URL`, when explicitly set, overrides the environment-specific URL.

Storage-state files can contain credentials or session tokens. Keep them out of source control and use only approved test accounts. The project ignores `playwright/.auth/` and `storage-state*.json`.

## Reports, screenshots, traces, and logs

Playwright is configured to capture screenshots, videos, and traces on failure. Reports and test output are written under ignored build-output folders.

```powershell
# Generate the Allure HTML report from the latest run
npm run allure:generate

# Open the generated Allure report
npm run allure:open
```

Allure results are written to `reports/allure-results/`; the Playwright HTML report is written to `reports/playwright-html/`. Allure CLI requires Java. Per-test structured logs are written to `logs/` and an execution-log attachment is added to each Playwright result. Use `npx playwright show-trace <trace-file>` to inspect a trace.

## Framework structure

```text
.
├── .github/workflows/playwright.yml
├── logs/                           # Per-test structured logs (generated)
├── reports/                        # Allure and Playwright HTML reports (generated)
├── screenshots/                    # Explicit utility screenshots (generated)
├── src/
│   ├── config/environment.ts       # Validated environment and base URL resolution
│   ├── fixtures/test-fixtures.ts   # Page-object, logger, and API fixtures
│   ├── pages/                      # BasePage and CarWale page objects
│   └── utils/                      # API, data, date, logging, random, screenshot, wait helpers
├── test-data/carwale.json          # External sample test data
├── tests/smoke/                    # Read-only smoke specs
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

Add page objects under `src/pages`, feature-specific tests under `tests`, and non-secret data under `test-data`.

## Design and extension guidance

- **POM:** page classes encapsulate selectors and user-facing operations; tests use fixture-provided page objects rather than raw locators.
- **BasePage:** common interaction helpers use Playwright auto-waiting, named test steps, and descriptive error context. Fixed sleeps are avoided.
- **Fixtures:** each test receives isolated Playwright context/page objects, a test logger, and an API helper. Add authenticated fixtures only for approved test identities and a documented login flow.
- **Data:** `readJsonData<T>()` reads JSON confined to `test-data/`. Do not put credentials or customer information in fixture files.
- **API:** `ApiClient` is a small reusable request helper; add endpoint-specific contracts and tests when API scope is approved.
- **Allure:** the reporter consumes Playwright steps, attachments, and failure artifacts. Keep test names and step names descriptive.
- **Tags:** include tags such as `@smoke` or `@regression` in test titles, then filter with `--grep`.
- **Parallelism:** tests are fully parallel. Keep tests independent and use unique test data for any future write flows. Reduce `CI_WORKERS` for rate-limited environments; do not use retries to conceal flaky tests.
- **Retries:** local runs use no retries; CI retries failures twice and records traces/videos/screenshots for diagnosis. Treat a retry-pass as a signal to investigate, not as proof of stability.

## Adding a new page and test

1. Add a strongly typed page class in `src/pages/` extending `BasePage`.
2. Keep locators private and expose meaningful actions/assertions.
3. Register the page as a custom fixture in `src/fixtures/test-fixtures.ts`.
4. Add a spec under `tests/` and use fixture methods only.
5. Add stable, non-sensitive data to `test-data/` if the test needs it.
6. Run `npm run typecheck`, the focused spec, and the smoke suite before opening a pull request.

## CI/CD

`.github/workflows/playwright.yml` installs Node dependencies and browser binaries, type-checks, runs the test suite, generates Allure output, and uploads test results, reports, and logs as a GitHub Actions artifact. Configure environment URLs and any future test credentials using repository variables/secrets. Review public-site terms and rate limits before scheduling repeated production runs.

## Scope note

The example uses CarWale’s public journeys rather than a generic `LoginPage`: a login route and credential flow were not part of the requested public-site scope. Add a login POM only when the exact authenticated product journey and test-account policy are confirmed.
