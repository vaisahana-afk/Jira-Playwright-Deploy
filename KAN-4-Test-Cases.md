# KAN-4 — Swag Labs Login Test Cases

## Requirement / BRD

- **Jira:** [KAN-4 — Verify Standard User Login on Swag Labs Web Application](https://vaisahana.atlassian.net/browse/KAN-4)
- **Application under test:** [Swag Labs](https://www.saucedemo.com/)
- **Feature:** Verify login page availability, successful standard-user login, and invalid-login handling.
- **Jira status:** Idea

### Acceptance criteria

1. **Page load:** Navigating to `https://saucedemo.com` loads the login page with Username, Password, and Login controls.
2. **Successful login:** Entering `standard_user` and `secret_sauce` redirects to `/inventory.html` and shows **Products**.
3. **Invalid login:** Entering `locked_out_user` or `wrong_pass` keeps the user on the login page and displays an error banner.

## Test setup

- Use a supported browser with network access.
- Start each test from `https://www.saucedemo.com/`.
- Test credentials:
  - Standard username: `standard_user`
  - Locked-out username: `locked_out_user`
  - Valid password: `secret_sauce`
  - Invalid password: `wrong_pass`
- Reset the browser to the login page between test cases.

## Scenario inventory

### Positive scenarios

| Scenario ID | Scenario | Acceptance criterion |
|---|---|---|
| POS-01 | Open the application and verify the login page and required controls are visible. | AC 1 |
| POS-02 | Log in with the standard user and valid password; verify the inventory page and Products heading. | AC 2 |

### Negative scenarios

| Scenario ID | Scenario | Acceptance criterion |
|---|---|---|
| NEG-01 | Attempt login as the locked-out user with the valid password; verify login is rejected with an error. | AC 3 |
| NEG-02 | Attempt login as the standard user with an incorrect password; verify login is rejected with an error. | AC 3 |

Blank credentials, unknown usernames, and other account types are not specified by KAN-4 and are excluded from the acceptance test set. Add them only if product requirements define their expected behavior.

## Detailed test cases

### TC-POS-01 — Login page loads with required controls

- **Type / priority:** Positive / High
- **Mapped scenario / AC:** POS-01 / AC 1
- **Preconditions:** Browser is open; user is logged out.
- **Steps and expected results:**
  1. Navigate to `https://www.saucedemo.com/`.
     - The Swag Labs login page loads successfully.
  2. Locate the Username field.
     - The Username field is visible and available for input.
  3. Locate the Password field.
     - The Password field is visible and available for input.
  4. Locate the Login button.
     - The Login button is visible and available to activate.
- **Pass criteria:** All three controls are present on the login page.

### TC-POS-02 — Standard user can log in successfully

- **Type / priority:** Positive / High
- **Mapped scenario / AC:** POS-02 / AC 2
- **Preconditions:** Login page is loaded; user is logged out.
- **Test data:** Username `standard_user`; password `secret_sauce`.
- **Steps and expected results:**
  1. Enter `standard_user` in the Username field.
     - The username is entered.
  2. Enter `secret_sauce` in the Password field.
     - The password is entered and treated as a password value.
  3. Activate Login.
     - Authentication succeeds.
  4. Verify the current URL.
     - The page is `/inventory.html` on the Swag Labs host.
  5. Verify the page content.
     - The **Products** heading is visible.
- **Pass criteria:** The user reaches the inventory page and sees **Products**.

### TC-NEG-01 — Locked-out user is rejected

- **Type / priority:** Negative / High
- **Mapped scenario / AC:** NEG-01 / AC 3
- **Preconditions:** Login page is loaded; user is logged out.
- **Test data:** Username `locked_out_user`; password `secret_sauce`.
- **Steps and expected results:**
  1. Enter `locked_out_user` in the Username field.
     - The username is entered.
  2. Enter `secret_sauce` in the Password field.
     - The password is entered.
  3. Activate Login.
     - Authentication is rejected.
  4. Verify the current URL and page.
     - The user remains on the login page and does not reach `/inventory.html`.
  5. Verify the error feedback.
     - An error banner is displayed.
- **Pass criteria:** Login is denied, the login page remains open, and an error banner is visible.

### TC-NEG-02 — Incorrect password is rejected

- **Type / priority:** Negative / High
- **Mapped scenario / AC:** NEG-02 / AC 3
- **Preconditions:** Login page is loaded; user is logged out.
- **Test data:** Username `standard_user`; password `wrong_pass`.
- **Steps and expected results:**
  1. Enter `standard_user` in the Username field.
     - The username is entered.
  2. Enter `wrong_pass` in the Password field.
     - The incorrect password is entered.
  3. Activate Login.
     - Authentication is rejected.
  4. Verify the current URL and page.
     - The user remains on the login page and does not reach `/inventory.html`.
  5. Verify the error feedback.
     - An error banner is displayed.
- **Pass criteria:** Login is denied, the login page remains open, and an error banner is visible.

## Previous browser verification

The four acceptance scenarios above were manually exercised in a browser during the previous session. The page-load, valid-login, locked-out-user, and incorrect-password checks all passed. This is manual browser verification, not a run of the repository's automated Playwright test suite.

## Reusable prompt for next time

> Fetch the Jira issue specified below and read its description and acceptance criteria as the source of truth. Open the stated application URL, enumerate all in-scope positive and negative test scenarios, and write detailed test cases with IDs, priorities, prerequisites, test data, numbered steps, expected results, and acceptance-criteria traceability. Save the result as a Markdown file in the current directory and report its path. Keep unspecified behavior clearly out of scope; distinguish manual browser checks from automated test-suite results.
>
> Jira: https://vaisahana.atlassian.net/browse/KAN-4  
> Application under test: https://www.saucedemo.com/
