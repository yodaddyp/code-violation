# testing-library/no-await-sync-queries

- **Rule:** `testing-library/no-await-sync-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `getBy*` and `queryBy*` queries are sync, so an `await` before them does nothing. The agent removes the `await`.
- **Options:** none
