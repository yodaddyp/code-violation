# testing-library/await-async-queries

- **Rule:** `testing-library/await-async-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** An unawaited `findBy*` query returns a pending promise, so assertions on it fail or pass for the wrong reason. The agent adds `await` before the query.
- **Options:** none
