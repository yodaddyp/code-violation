# testing-library/no-manual-cleanup

- **Rule:** `testing-library/no-manual-cleanup`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** Testing Library cleans up after each test, so a manual `cleanup()` call does nothing. The agent removes the call.
- **Options:** none
