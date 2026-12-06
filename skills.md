# CarWale Playwright Skills

## Purpose

This file documents reusable skills, procedures, and checklists for maintaining and testing this Playwright framework.

`skills.md` contains the **what and how** for repeatable tasks. It is a capability catalog, not the operating-agent identity or general repository policy in `agent.md`.

## Skill: Add a Smoke Test

**Use for:** Adding read-only coverage for a public user journey.

1. Choose or create a feature spec under `tests/smoke/`.
2. Import `test` and `expect` from `src/fixtures/test-fixtures.ts`.
3. Add a descriptive test title and `@smoke` when the test belongs in the smoke suite.
4. Use fixture-provided page objects rather than directly constructing them.
5. Use external JSON data from `test-data/` for stable values.
6. Keep navigation and assertions in named page-object methods.
7. Run `npm run typecheck`.
8. Run the focused spec in Chromium and the relevant broader suite.

**Example structure:**

```typescript
test('describes the public journey @smoke', async ({ homePage }) => {
  await homePage.goto();
  await homePage.expectLoaded();
});
```

## Skill: Add a Page Object

**Use for:** Encapsulating a new or existing CarWale public page.

1. Create a strongly typed class in `src/pages/` extending `BasePage`.
2. Keep Locators private and initialize them from the Playwright `Page`.
3. Expose meaningful actions and assertions such as `goto`, `searchForCar`, or `expectLoaded`.
4. Route interaction and validation through inherited `BasePage` helpers where appropriate.
5. Use named test steps and descriptive error context.
6. Register the page object in `src/fixtures/test-fixtures.ts`.
7. Add the fixture type to the `FrameworkFixtures` interface.
8. Instantiate the page object in the fixture with `page` and `testLogger`.

## Skill: Add or Update Test Data

**Use for:** Replacing hard-coded URLs, search values, slugs, city names, or display values.

1. Add non-secret values to `test-data/carwale.json` or a feature-specific JSON file.
2. Read data with `readJsonData<T>()`.
3. Define a local interface matching the JSON shape.
4. Reuse slugs and route paths for route consistency.
5. Keep generated, environment-specific, and credential data outside source-controlled JSON.
6. Verify every data change against the public journey or approved test environment.

## Skill: Configure an Environment

**Use for:** Running tests against `dev`, `qa`, `staging`, or `prod`.

1. Set `TEST_ENV` to an allowed environment name.
2. Set `BASE_URL` or the matching variable:
   - `DEV_BASE_URL`
   - `QA_BASE_URL`
   - `STAGING_BASE_URL`
   - `PROD_BASE_URL`
3. Set `HEADLESS=true` or `HEADLESS=false` if headed behavior is required.
4. Set `CI_WORKERS` only for a validated parallelism limit.
5. Keep secrets in environment variables or approved CI secrets.
6. Run `npm run typecheck` and a focused spec before broad execution.

## Skill: Debug a Playwright Failure

**Use for:** Investigating a failing test or flaky browser behavior.

1. Re-run one failing spec and project.
2. Inspect console output, the HTML report, Allure result, and attached trace.
3. Inspect `logs/` and screenshots or videos under `test-results/`.
4. Classify the failure:
   - application/content change;
   - route or environment issue;
   - selector or accessibility issue;
   - timing/wait issue;
   - browser-specific behavior;
   - framework/configuration defect.
5. Change the selector, wait strategy, page method, or test expectation at the root cause.
6. Avoid adding retries or fixed sleeps to hide instability.
7. Re-run the focused test and relevant smoke suite.

Useful commands:

```powershell
npx playwright test tests/smoke/<spec>.spec.ts --project=chromium
npx playwright test tests/smoke/<spec>.spec.ts --grep "<test title>" --project=chromium
npx playwright show-trace <trace-file>
```

## Skill: Run the Smoke Suite

**Use for:** Standard local validation before completing a framework or test change.

```powershell
npm run typecheck
npm run test:smoke
npx playwright test --grep @smoke --project=chromium
```

CI validation additionally uses all configured browser projects and uploads Playwright HTML, Allure, traces, videos, logs, and test-results artifacts.

## Skill: Diagnose Cross-Browser Differences

**Use for:** A test that passes in Chromium but fails in Firefox or WebKit.

1. Run the same spec in each affected project.
2. Compare selectors, navigation timing, responsive layout, and browser console behavior.
3. Use role and accessible-name locators where the page supports them.
4. Use stable structural selectors only when no usable semantic locator exists.
5. Avoid browser-specific sleeps or conditional assertions unless a real browser limitation is documented.
6. Confirm that the application journey is equivalent across browsers.

## Skill: Update CI

**Use for:** Changes to `.github/workflows/playwright.yml`.

1. Preserve Node.js 20+ compatibility; the current workflow uses Node.js 22.
2. Use npm cache and `npm ci` for reproducible dependency installation.
3. Install the required Playwright browsers and operating-system dependencies.
4. Run `npm run typecheck` before UI tests.
5. Generate Allure reports even after test failures with `if: always()`.
6. Upload logs and generated reports with stable, descriptive artifact names.
7. Store approved environment values in variables/secrets rather than workflow literals.

## Skill: Generate and Review Reports

**Use for:** Reviewing or publishing local test evidence.

```powershell
npm run allure:generate
npm run allure:open
```

- Playwright HTML output is written to `reports/playwright-html/`.
- Allure results are written to `reports/allure-results/`.
- Allure HTML output is written to `reports/allure-report/`.
- Structured Pino logs are written to `logs/`.
- Failure screenshots, videos, and traces are retained according to `playwright.config.ts`.

Review the report as evidence of what happened. Do not use a retry-pass to hide repeated first-attempt failures.

## Skill: Preserve Test Safety

**Use for:** Every task that may interact with a live website or authenticated service.

1. Default to read-only public routes.
2. Do not submit lead, sell-car, valuation, or contact forms.
3. Do not create or delete listings.
4. Do not assume credentials or use fabricated login flows.
5. Use synthetic data only in an approved test environment.
6. Respect public-site terms and rate limits.
7. Stop and ask for approval before introducing writes to production or uncertain external services.
