# CarWale Website Test Plan

| Document field | Value |
|---|---|
| Product | CarWale public website — [carwale.com](https://www.carwale.com/) |
| Document owner | Test Lead |
| Version | 1.0 |
| Prepared | 05 December 2026 |
| Status | Draft — confirm release scope, environments, and business rules before execution |

## 1. Purpose and objective

This plan defines how to verify the customer-facing CarWale website before a release. Testing will establish that visitors can discover and compare new cars, find used-car listings, understand city-specific pricing, and begin the car-selling or valuation journeys. It also covers the quality attributes that protect these journeys: accessibility, responsive behavior, performance, compatibility, privacy, and resilience.

The goal is to provide evidence for a release decision—not to certify third-party services or guarantee the accuracy of market prices. Price, inventory, and valuation results will be checked against approved test data and business rules supplied by the product/data owners.

## 2. Product overview

CarWale is a consumer automotive discovery and marketplace website. The public experience observed for this plan includes:

- New-car discovery through brands, budgets, body types, fuel types, transmission, seating capacity, model pages, and city-specific on-road-price information.
- Used-car discovery through city and brand pages, listings, filters, and vehicle details.
- Seller journeys including vehicle registration number entry or manual vehicle selection, and links to car valuation.
- Used-car valuation inputs including buyer/seller selection, manufacturing year, city, car, kilometres driven, and ownership count.
- Supporting editorial content, navigation, promotional modules, and FAQs.

The live website is dynamic. Inventory, prices, models, content, form fields, and available services can change; confirm the target release’s approved requirements and data before asserting exact values.

## 3. Scope

### In scope

1. **Common site experience**
   - Landing page load, navigation, menus, search, city selection, footer, breadcrumbs, links, and browser history.
   - Responsive layout, image/content rendering, empty/loading/error states, and consent/privacy controls where shown.
2. **New cars**
   - New-car listing and discovery, brand/model navigation, filters, sorting (where available), and result counts.
   - Model detail information and navigation to variants, specifications, reviews, images, comparisons, dealer/lead forms (where offered), and price pages.
   - City selection and on-road price breakdown/calculator, including displayed currency and component totals.
3. **Used cars**
   - Used-car landing, city/brand navigation, listing search, filters, sorting, pagination or lazy loading, and vehicle detail pages.
   - Contact, enquiry, or lead actions exposed on a listing (where offered).
4. **Sell a car**
   - Registration-number lookup entry and response; manual make/model/variant path where available.
   - Required-field validation, progression, and safe handling of submission/retry states.
5. **Used-car valuation**
   - Buyer/seller choice and vehicle/year/city/usage/ownership inputs.
   - Input validation, valuation result presentation, and next-step links.
6. **Cross-cutting quality**
   - Functional, integration, regression, exploratory, compatibility, responsive, accessibility, performance, privacy, and security checks at an appropriate black-box level.
   - Analytics/consent behavior only where instrumentation requirements and test access are supplied.

### Out of scope

- Internal dealer, seller, CMS, moderation, operations, or administrative portals.
- Native mobile applications; mobile web browser coverage remains in scope.
- End-to-end vehicle purchase, financing approval, insurance issuance, ownership transfer, or physical inspection outside the website.
- Independent verification of market prices, valuation-model accuracy, listing authenticity, or the completeness of third-party inventory.
- Penetration testing, source-code review, infrastructure testing, or load generation against production.
- Third-party systems’ internal behavior (OTP/SMS, maps, analytics, identity, dealer CRM, payment or advertising platforms); only CarWale integration behavior and agreed sandbox responses are in scope.
- Content/editorial correctness beyond approved links, display, and release-provided acceptance criteria.

## 4. Test strategy and approach

### Test levels

- **Component/API and integration:** owned by engineering/QA with mocks or approved non-production services; verify request/response mapping and error handling where access is available.
- **System / end-to-end:** browser-based testing of critical visitor journeys in the agreed test environment.
- **Regression:** rerun impacted functional cases and the full smoke suite for each release candidate.
- **Exploratory:** risk-focused sessions for unusual city/model combinations, stale inventory, interrupted forms, slow networks, and responsive layouts.
- **Non-functional:** accessibility, performance, compatibility, privacy, and security checks against the agreed acceptance thresholds.
- **UAT:** product/business stakeholders validate content, commercial rules, and intended lead/valuation outcomes.

### Test design techniques

Use equivalence partitioning and boundary-value analysis for form fields and filters; decision tables for combinations of city, vehicle, and service availability; state-transition testing for multi-step seller/valuation forms; and pairwise coverage for browser/device combinations. Include positive, negative, boundary, interruption, recovery, and duplicate-submission cases.

### Prioritization

- **P0 / Critical:** primary journeys unavailable, data exposure, materially incorrect user-specific price, or release-blocking outage.
- **P1 / High:** major journey or high-traffic feature broken, or reliable submission/contact cannot be completed.
- **P2 / Medium:** partial functional defect with a workaround or limited reach.
- **P3 / Low:** cosmetic/content issue with negligible journey impact.

Priorities are proposed; align with the product’s incident and severity policy.

## 5. High-level scenarios

| ID | Scenario | Key coverage |
|---|---|---|
| HS-01 | Browse and find a new car | Open new cars, search/browse by brand/model, apply and clear filters, open a model page. |
| HS-02 | Compare new-car options | Select comparable models/variants, review comparison data, navigate back without losing context. |
| HS-03 | Check a new car’s on-road price | Select model/variant and city, inspect price components and total, change city and verify recalculation. |
| HS-04 | Browse used cars in a city | Select city, filter by make/model, price, year, fuel, and transmission (as offered), open a listing. |
| HS-05 | Contact a used-car seller/dealer | Submit valid enquiry using approved test contact details; verify confirmation and duplicate/error handling. |
| HS-06 | Start selling with registration lookup | Enter valid/invalid registration input, inspect fetched details, correct or retry; verify no sensitive data leakage. |
| HS-07 | Start selling manually | Choose make/model/variant and progress through required details; verify validation and recovery from interrupted steps. |
| HS-08 | Obtain a used-car valuation | Select buyer/seller, year, city, car, kilometres, and ownership; review result and relevant next steps. |
| HS-09 | Navigate from editorial content | Open a news/review article from the homepage, verify content rendering, breadcrumbs, and related links. |
| HS-10 | Continue after common failures | Handle unavailable inventory, failed service response, offline/slow connection, expired session, and retry gracefully. |
| HS-11 | Use the site on mobile and keyboard | Complete primary journeys at narrow viewport and with keyboard/screen-reader assistance. |

## 6. Detailed functional test cases

Preconditions unless stated: use the approved QA/staging environment, current supported test data, and non-personal contact details. Validate prices and business rules against the signed-off reference data for the selected city/model. “Where offered” means the control is part of the target release.

| ID | Pri. | Test case and steps | Expected result |
|---|---:|---|---|
| TC-001 | P0 | Open the homepage in a clean browser session; reload; follow a primary navigation link and return using browser Back. | Page loads without a blocking error; navigation destinations are correct; Back returns to the expected page/state. |
| TC-002 | P1 | Use global car search with a valid model, partial name, no match, and cleared input. | Relevant suggestions/results appear; no-match and empty states are understandable; selection opens the correct model; no stale suggestion remains. |
| TC-003 | P1 | Open new-car discovery; filter by brand, budget, body type, fuel, transmission, and seating (individually and in combination); clear filters. | Results satisfy selected filters; counts and selected controls stay consistent; clearing restores the default result set. |
| TC-004 | P1 | Open a new-car model page from search and from a listing; inspect variant/specification/review/image sections and internal links. | Correct model and content render; links resolve to the selected model/section; missing optional content does not break the page. |
| TC-005 | P1 | Compare two or more eligible models/variants; remove one and add another; refresh or navigate Back. | Comparison data is associated with the right vehicles; add/remove and navigation state behave as designed; unavailable combinations are explained. |
| TC-006 | P0 | Open a model’s on-road price page, choose a supported city and variant, and inspect ex-showroom price, taxes/fees, insurance, and total. | Correct city/model/variant is shown; components and total match approved test data and documented rounding; no missing or duplicated component. |
| TC-007 | P1 | Change city and variant on the price page; refresh and use Back/Forward. | Price is recalculated for the selected combination; location context is retained or reset according to approved behavior; URL/state remains consistent. |
| TC-008 | P1 | Open used-car discovery for a city; apply make/model, price range, year, kilometres, fuel, and transmission filters; sort and clear. | Only matching listings are shown; sort order, counts, selected filters, and clear behavior are correct. |
| TC-009 | P1 | Open a used-car listing from search; inspect photos, price, vehicle details, seller information, and related listings. | Listing identity and details remain consistent; unavailable fields are handled gracefully; no broken primary action or image layout. |
| TC-010 | P1 | Submit a valid used-car enquiry/contact form with approved test data; submit twice quickly. | A clear confirmation is shown once; duplicate prevention/idempotency follows requirements; no unapproved personal data appears in the UI or URL. |
| TC-011 | P1 | Submit a contact form with missing, malformed, too-short, and boundary values; correct the errors and resubmit. | Inline errors identify invalid fields; invalid submission is blocked; valid correction can proceed without re-entering unrelated fields. |
| TC-012 | P1 | Start Sell Car using a valid supported registration number, then an invalid/unsupported value; retry after service failure. | Valid lookup returns the correct permitted vehicle data; invalid/no-match/failure states are clear and recoverable; sensitive registration data is not exposed in logs or URLs. |
| TC-013 | P1 | Start Sell Car using manual vehicle selection; choose make, model, and variant, then continue with required details. | Valid selections progress correctly; dependent choices update; unsupported combinations are not selectable or are explained. |
| TC-014 | P1 | Exercise seller form required fields using blank, invalid, boundary, and valid values; navigate Back and resume. | Required-field validation is accurate; entered data is preserved as designed; no invalid listing/lead is created. |
| TC-015 | P1 | Complete valuation inputs for buyer and seller roles using approved year, city, car, kilometres, and ownership combinations. | Each input is accepted only when valid; dependencies (year/model/variant) are correct; result corresponds to the submitted vehicle/context. |
| TC-016 | P1 | Test valuation with missing selections, unsupported vehicle/city, minimum/maximum year and kilometres, and retry after service error. | Validation and unsupported states are clear; service failure does not display a fabricated valuation; retry is available where appropriate. |
| TC-017 | P1 | From valuation results, follow listing/selling/related-car links, then use Back. | Next-step destination matches the result context; no accidental loss or substitution of the selected vehicle. |
| TC-018 | P1 | Open a listing/model/article through internal navigation and direct URL; test unknown and malformed paths. | Valid deep links work; invalid routes show a branded not-found/redirect outcome; no server diagnostics or sensitive details are shown. |
| TC-019 | P2 | Load pages with no results, unavailable images, delayed responses, and a simulated service error. | Empty/loading/error states are distinguishable; layout remains usable; a retry or alternative route is available where expected. |
| TC-020 | P1 | Accept, reject, and revisit cookie/consent controls (where presented); inspect behavior before and after the choice. | Choice is respected and persists according to policy; non-essential tracking follows consent requirements; preference can be changed through the provided control. |
| TC-021 | P1 | Check keyboard navigation, visible focus, labels, error associations, headings, image alternatives, and zoom/reflow on primary flows. | Core tasks are operable without a pointer; focus order and announcements are meaningful; no loss of essential content at supported zoom. |
| TC-022 | P1 | Test common supported desktop and mobile browsers, narrow/wide viewports, portrait/landscape, and touch targets. | Primary journeys render and work without overlap, clipping, horizontal scroll (unless intentional), or inaccessible controls. |
| TC-023 | P1 | Interrupt a multi-step form by refresh, Back, session expiry, or network loss; resume or restart. | Data recovery follows requirements; expired/failed submissions are not reported as successful; user receives a clear next action. |
| TC-024 | P2 | Inspect analytics/consent events for approved page views and primary actions using the QA analytics setup. | Required events fire once with correct non-sensitive attributes; consent preferences are honored; PII and registration/contact details are excluded. |

## 7. Smoke test suite

Run this compact suite after each deployment and before broader regression. Any P0 failure blocks further release sign-off until triaged.

| Smoke ID | Check | Pass condition |
|---|---|---|
| SM-01 | Homepage and primary navigation load | Homepage renders; new cars, used cars, sell car, and valuation entry points are reachable. |
| SM-02 | New-car discovery to model page | Search/browse returns results and opens the intended model. |
| SM-03 | City-specific price page | A supported model/city/variant displays a valid price summary with no calculation error. |
| SM-04 | Used-car search to listing | A supported city search returns listings and a listing detail page opens. |
| SM-05 | Seller form entry | Registration lookup or manual route starts; required-field validation is functional. |
| SM-06 | Valuation journey | Inputs can be selected and a valid test combination returns a result or the expected controlled response. |
| SM-07 | Consent and responsive sanity | Consent controls work as expected; homepage and one core journey are usable at desktop and mobile widths. |
| SM-08 | Critical error monitoring | No new blocking client/server error is observed during the smoke run; failed integrations are surfaced gracefully. |

## 8. Non-functional acceptance

Agree final numerical targets with product and engineering before execution. Proposed baseline checks:

- **Performance:** measure representative pages and journeys under an agreed network/device profile. Use Core Web Vitals (LCP, INP, CLS) and server/API response percentiles; set release thresholds against the product SLO rather than treating a single lab run as definitive.
- **Accessibility:** target WCAG 2.2 AA for critical public journeys, subject to product policy; combine automated checks with keyboard and assistive-technology review.
- **Compatibility:** current and previous supported major versions of Chrome, Edge, Firefox, and Safari; iOS Safari and Android Chrome on agreed devices. Final support matrix is a product decision.
- **Security/privacy:** verify HTTPS, secure handling of form data, authorization boundaries for any account-specific content, safe output encoding, reasonable abuse controls, consent behavior, and absence of PII in URLs/client-visible diagnostics. Execute only approved, non-destructive checks in non-production; formal penetration testing is separate.
- **Reliability/resilience:** verify clear behavior for timeouts, unavailable data, empty inventory, and recoverable service failures.
- **SEO/content rendering:** verify canonical/metadata/structured content and crawlability only if included in the release requirements; do not make search-ranking outcomes a release gate.

## 9. Test environment, tools, and data

### Environments

- Preferred: production-like QA/staging build with representative inventory and approved test integrations.
- Production smoke, if required, must be read-only or use explicitly approved test accounts/data and avoid creating real leads/listings.
- Record build/release identifier, environment URL, test date, browser/device, network profile, and integration status for each run.

### Tools

Use the team-approved browser automation and issue-tracking tools; browser DevTools for console/network inspection; accessibility scanners plus manual keyboard/screen-reader checks; and approved performance tooling. Do not send customer data or proprietary diagnostics to unapproved external tools.

### Test data

- Maintain a small stable set of supported new models, variants, cities, and expected on-road-price breakdowns.
- Maintain used listings covering available/inactive, different price bands, cities, fuel/transmission, and missing optional attributes.
- Use synthetic names/contact details, approved test registration numbers, and sandbox OTPs. Never use real customer records.
- Include boundary data for year, kilometres, price, phone/contact fields, and free text as defined by requirements.
- Confirm data refresh cadence, test-data reset process, and the expected response for unavailable models/cities before execution.

## 10. Entry criteria

Testing may begin when:

1. Release scope, acceptance criteria, supported browsers/devices, and critical journeys are approved.
2. Candidate build is deployed to the agreed environment and build/version is identifiable.
3. Environment, dependencies, test accounts, synthetic data, and sandbox integrations are available and smoke-checked.
4. Requirements for price calculations, valuation, form validation, consent, and lead submission are documented or an accountable product owner is available to decide expected behavior.
5. Test cases and defect severity policy are reviewed; known issues and exclusions are recorded.

## 11. Exit criteria and release recommendation

Recommend release only when all of the following are true or have a formally accepted exception:

1. All P0 and P1 planned tests are executed; 100% pass, or each failure has an approved disposition and documented risk acceptance.
2. At least 95% of the planned in-scope test cases are executed; all remaining cases have a reason, owner, and impact assessment.
3. Smoke suite passes on the release candidate in the target environment.
4. No open Critical/Blocker defects; no open High defects affecting a critical journey, privacy, or materially incorrect user-specific pricing/valuation unless explicitly accepted by the business owner.
5. Regression on impacted areas is complete; known defects have workarounds and release notes where applicable.
6. Required accessibility, compatibility, and performance checks meet agreed targets or have signed-off exceptions.
7. Test summary, defect list, residual risks, and product/UAT approvals are available to release stakeholders.

## 12. Defect management and reporting

Log each defect with: title, environment/build, severity and priority, affected URL/feature, preconditions, reproducible steps, expected vs actual result, reproducibility, browser/device, timestamp, sanitized evidence, and related test case. Do not attach real personal data, authentication secrets, or unredacted registration/contact information.

Suggested workflow: **New → Triaged → In Progress → Ready for Retest → Verified → Closed** (or **Rejected / Deferred** with rationale). Retest the fix and run targeted regression. Escalate P0/P1 defects immediately through the release channel.

Daily or per-cycle reporting should include: planned/executed/passed/failed/blocked counts; pass rate; open defects by severity/age; smoke status; environment blockers; coverage by journey; and top residual risks.

## 13. Deliverables

- Approved test plan and scope/assumption log.
- Requirements-to-test traceability matrix, including links to acceptance criteria.
- Prioritized test cases and reusable test data inventory.
- Smoke, regression, compatibility, accessibility, and performance results as applicable.
- Defect reports with retest evidence and release-candidate regression status.
- Test execution summary / release recommendation with residual risks and accepted exceptions.
- UAT sign-off and final test closure record.

## 14. Roles and responsibilities

| Role | Responsibility |
|---|---|
| Test Lead | Own plan, risk/coverage, coordination, reporting, triage, and release recommendation. |
| QA Engineer | Design and execute functional, exploratory, regression, and cross-browser cases; report and retest defects. |
| Engineering | Provide testable builds, diagnostics, integration support, fixes, and technical risk assessments. |
| Product Owner / Business SME | Approve requirements, price/valuation rules, content expectations, priorities, and risk exceptions. |
| UX / Accessibility | Review interaction, responsive behavior, and accessibility requirements. |
| Operations / Release Manager | Coordinate deployment, environment readiness, monitoring, rollback decision, and release approvals. |
| Data / Partner owners | Supply representative test data and sandbox behavior for inventory, pricing, valuation, lead, and identity services. |

## 15. Risks, dependencies, and mitigations

| Risk / dependency | Impact | Mitigation |
|---|---|---|
| Inventory, prices, and models change frequently | False failures or non-repeatable results | Use stable QA fixtures and timestamped reference data; assert business rules rather than volatile homepage counts. |
| City-specific price and valuation rules are undocumented | Cannot determine correctness | Obtain approved examples, rounding rules, exclusions, and expected outputs before execution. |
| Third-party services or OTP are unavailable | End-to-end journey blocked | Use approved sandbox/mocks; separately record integration health and test the user-facing failure/retry path. |
| Production actions could create real leads/listings | Customer impact or privacy issue | Prefer staging; gate production checks, use approved test identities, and prohibit unintended submissions. |
| Ads, personalization, or consent alter page layout/state | Flaky tests and coverage gaps | Define test profiles, document consent state, and avoid asserting nondeterministic ad content. |
| Browser/device coverage is not agreed | Unsupported configurations may escape validation | Product owner signs off a support matrix and representative device set. |
| Form or service schemas change late | Regression risk | Include contract-change notification and targeted regression in release readiness. |

## 16. Schedule and estimation

Create a release-specific schedule after scope and environment readiness are confirmed. A typical sequence is:

1. **Planning and readiness:** requirements review, risk assessment, test data/environment validation.
2. **Test design:** cases, traceability, and expected price/valuation data approved.
3. **Execution cycle 1:** smoke, functional, integration, and exploratory testing.
4. **Fix / retest / regression:** defect verification and impacted-journey regression.
5. **Non-functional and UAT:** agreed compatibility, accessibility, performance, privacy, and business sign-off.
6. **Closure:** test summary, residual risk acceptance, and release recommendation.

Track estimates and actuals separately for preparation, execution, defect retest, and regression. Schedule duration depends on release scope, environment stability, and integration availability.

## 17. Assumptions and open decisions

- This is a black-box plan for the public website and is not based on internal architecture or confidential requirements.
- Feature-specific behavior described as “where offered” must be confirmed against the release.
- Confirm supported browsers/devices, performance budgets, accessibility conformance target, severity definitions, and production-smoke policy.
- Confirm expected calculations and test vectors for on-road pricing and used-car valuation, and whether contact/lead submission is available in the test environment.
- Confirm applicable privacy/retention requirements and test-data handling rules with the organization’s privacy/security owners.

## 18. Approval

| Approver | Name | Decision / comments | Date |
|---|---|---|---|
| Product Owner |  |  |  |
| Engineering Lead |  |  |  |
| Test Lead |  |  |  |
| Release Manager |  |  |  |
