# testing-library/no-container

- **Rule:** `testing-library/no-container`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** `container` is the raw DOM node. Methods such as `querySelector` test the markup. They do not test what a user sees. The message names the replacement, such as `getByRole()`.
- **Options:** none
