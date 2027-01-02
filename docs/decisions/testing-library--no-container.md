# testing-library/no-container

- **Rule:** `testing-library/no-container`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** Methods on `container`, such as `querySelector`, test the markup, not what a user sees. The agent uses a `screen` query, such as `getByRole()`.
- **Options:** none
