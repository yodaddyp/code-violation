# testing-library/no-global-regexp-flag-in-query

- **Rule:** `testing-library/no-global-regexp-flag-in-query`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A regex with the `g` flag keeps `lastIndex` between calls. A query can then skip a match. The message names the flag. It does not say to remove the flag. The agent must remove `g`.
- **Options:** none
