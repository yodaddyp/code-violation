# testing-library/prefer-find-by

- **Rule:** `testing-library/prefer-find-by`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `findBy*` does the same wait as `waitFor` with `getBy*`, and it is shorter. The agent uses the `findBy*` query.
- **Options:** none
