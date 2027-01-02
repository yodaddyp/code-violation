# testing-library/no-global-regexp-flag-in-query

- **Rule:** `testing-library/no-global-regexp-flag-in-query`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A regex with the `g` flag keeps `lastIndex` between calls, so a query can skip a match. The agent removes the `g` flag.
- **Options:** none
