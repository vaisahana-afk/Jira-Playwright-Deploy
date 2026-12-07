# KAN-4 Test Summary and Assurance

## Scope

- **Requirement:** KAN-4 — Verify Standard User Login on Swag Labs Web Application
- **Application:** https://www.saucedemo.com/
- **In-scope acceptance criteria:** Login page controls, standard-user login, locked-out-user rejection, and invalid-password rejection.
- **Out of scope:** Unspecified behavior such as empty credentials, unknown users, account types other than those named in the test cases, and post-login functionality.

## Requirement source limitation

The Jira MCP service could not initialize in this environment because its executable was blocked by the local application-control policy. The unauthenticated Jira REST API also returned HTTP 401. Therefore, the acceptance criteria used for this run were taken from the existing local [KAN-4-Test-Cases.md](./KAN-4-Test-Cases.md) and prior `_8` execution workbook; they were not independently re-fetched or verified against Jira during this run. Confirm these criteria against KAN-4 before treating this report as a fresh Jira-approved baseline.

## Execution assurance

- **Execution:** Playwright automated run of `tests/kan-4-login.spec.ts`
- **Browser project:** Microsoft Edge
- **Result:** 4 passed, 0 failed, 0 skipped, 0 flaky
- **Run start (UTC):** 2026-12-07 18:11:00
- **Manual browser smoke check:** Opened Swag Labs and logged in as `standard_user`; the browser reached `/inventory.html`.
- **Console observation:** The manual browser session logged three errors: one unload permissions-policy violation and two Backtrace telemetry requests returning HTTP 401. These did not fail the login assertions; investigate separately if telemetry or console cleanliness is in scope.
- **Result detail:** See [KAN-4-Test-Execution-Report_9.xlsx](./KAN-4-Test-Execution-Report_9.xlsx).

## Test results

| Test case | Scenario | Priority | Result |
|---|---|---:|---|
| TC-POS-01 | Login page loads with required controls | High | Passed |
| TC-POS-02 | Standard user can log in successfully | High | Passed |
| TC-NEG-01 | Locked-out user is rejected | High | Passed |
| TC-NEG-02 | Incorrect password is rejected | High | Passed |

## Repository publication

The target GitHub repository was empty when inspected; it had no `main` branch or existing files. This report must be published together with the test specification and required Playwright project files to establish the repository's initial commit.
