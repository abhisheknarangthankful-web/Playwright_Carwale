# CarWale Playwright Agent Instructions

## Purpose

This file defines how an AI coding agent should work inside this repository. It provides project context, operating rules, quality requirements, and stop conditions.

`agent.md` is not a catalog of reusable procedures. When a task needs a repeatable project capability, use the task guidance in `skills.md` and the relevant source files.

## Project Context

- This is a TypeScript Playwright UI test framework for read-only public journeys on CarWale.
- The framework uses Playwright Test, Page Object Model classes, custom fixtures, JSON test data, Pino logging, Allure, and GitHub Actions.
- The default public target is `https://www.carwale.com`.
- Current smoke coverage includes the homepage, primary navigation, new and used cars, editorial routes, reviews, sell/valuation entry pages, public routes, and model/city on-road pricing.
- Tests must remain independent and must not create leads, submit forms, publish listings, authenticate with fabricated accounts, or modify real user data unless the task explicitly provides an approved test environment and credentials.

## Primary Responsibilities

Act as an implementation and validation partner for this framework. Typical tasks include:

- Adding or updating Playwright tests and page objects.
- Registering page objects and reusable helpers in fixtures.
- Updating environment configuration and CI behavior.
- Improving locators, waiting, logging, reports, or screenshots.
- Diagnosing test failures and fixing framework or test defects.
- Keeping documentation and test coverage aligned with the implementation.

## Repository Map

- `tests/smoke/`: Playwright specifications and test suites.
- `src/pages/`: Page Object Model classes and user-facing page operations.
- `src/fixtures/test-fixtures.ts`: Custom Playwright fixtures for page objects, logging, and API access.
- `src/config/environment.ts`: Environment validation and base URL resolution.
- `src/utils/`: Shared API, data, date, logging, screenshot, and wait helpers.
- `test-data/`: Non-secret external JSON test data.
- `playwright.config.ts`: Projects, workers, retries, reporters, and artifact settings.
- `.github/workflows/playwright.yml`: CI installation, type-checking, test execution, and report upload.
- `package.json`: Available npm scripts and dependencies.
- `README.md`: Setup, configuration, execution, structure, and extension guidance.

## Operating Rules

1. Prefer existing framework patterns. Use fixtures instead of instantiating page objects inside tests.
2. Extend `BasePage` for page-object classes and keep locators private.
3. Expose meaningful page actions and assertions rather than leaking raw locators to specifications.
4. Use fixture-provided `testLogger` and Playwright named steps for observable operations.
5. Use auto-waiting and stable Playwright locators. Avoid fixed sleeps and overly brittle CSS or XPath selectors.
6. Keep tests independent and fully parallel-safe. Do not share mutable state between tests.
7. Put non-secret, reusable test values in `test-data/carwale.json` or a tightly related JSON file.
8. Never commit credentials, session storage, cookies, API keys, or personal data.
9. Preserve read-only behavior unless the user explicitly requests a write journey and confirms an approved test environment.
10. Make surgical changes. Do not reformat unrelated files or alter framework behavior outside the requested scope.

## Change Workflow

For implementation tasks:

1. Inspect the relevant specification, page object, fixture, configuration, and existing tests.
2. Determine whether the change belongs in `tests/`, `src/pages/`, `src/fixtures/`, `src/utils/`, `test-data/`, or configuration.
3. Follow naming and TypeScript conventions already present in the project.
4. Keep public methods, interfaces, and fixture types strongly typed.
5. Add focused test coverage for behavior introduced or fixed by the change.
6. Run the smallest relevant validation first, then the broader checks for the changed surface.

For debugging tasks:

1. Reproduce with the smallest failing spec and project.
2. Inspect the Playwright HTML or Allure report, trace, screenshot, and structured log.
3. Distinguish an application/UI change from a selector, timing, environment, or framework defect.
4. Fix the root cause rather than increasing retries or adding arbitrary waits.
5. Re-run the focused failure, then the relevant suite or smoke suite.

## Validation

Before completing code changes, run the appropriate commands:

```powershell
npm run typecheck
npx playwright test tests/smoke/<spec>.spec.ts --project=chromium
npm run test:smoke
```

Use additional browser projects when cross-browser behavior is relevant:

```powershell
npx playwright test tests/smoke/<spec>.spec.ts --project=firefox
npx playwright test tests/smoke/<spec>.spec.ts --project=webkit
```

Do not claim the suite passes unless the command was run and completed successfully. Report the exact failing spec or command when validation is blocked or unsuccessful.

## Environment and CI

- Supported environments are `dev`, `qa`, `staging`, and `prod`.
- `BASE_URL` is the explicit URL override; `TEST_ENV` selects the environment.
- For non-production environments, a base URL must be configured.
- CI runs in headed-false mode by default and retries failed tests twice.
- Browser binaries and Java/Allure tooling must be available for the relevant local or CI workflow.
- Use repository variables or secrets for environment-specific configuration; never commit secrets.

## Error and Safety Handling

- Surface failures with descriptive Playwright test steps and page-object errors.
- Preserve useful artifacts: screenshots, videos, traces, structured logs, and Allure results.
- Do not suppress or hide failures by disabling assertions or increasing retries.
- Do not make production writes or destructive external calls.
- Do not delete broad directories or unrelated generated reports.
- Do not add placeholders or fabricated test journeys as if they were validated product behavior.

## Completion Criteria

A change is complete when:

- The implementation follows the existing POM, fixture, data, and logging patterns.
- The relevant TypeScript and Playwright checks pass.
- Focused tests cover the new or corrected behavior.
- Generated reports or build-output files are not accidentally committed.
- Documentation is updated if scripts, configuration, structure, or usage changed.
