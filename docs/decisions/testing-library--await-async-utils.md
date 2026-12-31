# testing-library/await-async-utils

- **Rule:** `testing-library/await-async-utils`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** An unawaited `waitFor` returns a pending promise. The test does not wait for the condition. The message is poor. It says `must be handled`, not `await`. The agent must add `await` before the util. `@typescript-eslint/no-floating-promises` reports the same call.
- **Options:** none
