# testing-library/await-async-queries

- **Rule:** `testing-library/await-async-queries`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** An unawaited `findBy*` query returns a pending promise. Assertions on it fail or pass for the wrong reason. The message is poor. It says `must be handled`, not `await`. The agent must add `await` before the query. `@typescript-eslint/no-floating-promises` reports the same call.
- **Options:** none
