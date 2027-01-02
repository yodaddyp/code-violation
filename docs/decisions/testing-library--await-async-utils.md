# testing-library/await-async-utils

- **Rule:** `testing-library/await-async-utils`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** An unawaited `waitFor` returns a pending promise, so the test does not wait for the condition. The agent adds `await` before the util.
- **Options:** none
