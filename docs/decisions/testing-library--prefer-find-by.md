# testing-library/prefer-find-by

- **Rule:** `testing-library/prefer-find-by`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** `findBy*` does the same wait as `waitFor` with `getBy*`. It is shorter. The message names the `findBy` query to use.
- **Options:** none
