# KAN-4 Test Summary and Assurance

## Execution date

2026-12-08

## Scope and source

- **Requirement:** KAN-4 — Verify Standard User Login on Swag Labs Web Application
- **Application:** https://www.saucedemo.com/
- **Requirement source:** Local cached [KAN-4-Test-Cases.md](./KAN-4-Test-Cases.md). No Jira API was called.
- **In-scope acceptance criteria:** Login page controls, standard-user login, locked-out-user rejection, and invalid-password rejection.
- **Out of scope:** Unspecified behavior such as empty credentials, unknown users, account types other than those named in the test cases, and post-login functionality.

## Automated execution

- **Command:** `npx playwright test`
- **Browser project:** Microsoft Edge
- **Full-suite result:** 6 passed, 3 failed, 0 skipped (9 tests total).
- **KAN-4 result:** 4 passed, 0 failed, 0 skipped.
- **Report:** [KAN-4-Test-Execution-Report_10.xlsx](./KAN-4-Test-Execution-Report_10.xlsx)

All four KAN-4 acceptance tests passed: login page controls, successful standard-user login, locked-out-user rejection, and invalid-password rejection.

The three failures are outside KAN-4: all are in `tests/KAN-5-login.spec.ts` and time out because the expected LOGIN entry is not found on the Gift City landing page. Two `tests/example.spec.ts` tests passed. These unrelated failures are included in the Excel execution report for transparency.

## KAN-4 test results

| Test case | Scenario | Priority | Result |
|---|---|---:|---|
| TC-POS-01 | Login page loads with required controls | High | Passed |
| TC-POS-02 | Standard user can log in successfully | High | Passed |
| TC-NEG-01 | Locked-out user is rejected | High | Passed |
| TC-NEG-02 | Incorrect password is rejected | High | Passed |
