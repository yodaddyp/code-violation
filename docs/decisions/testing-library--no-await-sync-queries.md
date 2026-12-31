# testing-library/no-await-sync-queries

- **Rule:** `testing-library/no-await-sync-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `getBy*` and `queryBy*` queries are sync. An `await` before them does nothing. The message names the query and says that it needs no `await`. `@typescript-eslint/await-thenable` reports the same `await`.
- **Options:** none
