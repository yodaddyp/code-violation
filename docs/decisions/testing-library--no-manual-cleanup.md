# testing-library/no-manual-cleanup

- **Rule:** `testing-library/no-manual-cleanup`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** Testing Library cleans up after each test when the test runner runs `afterEach`. A manual `cleanup()` call adds code that does nothing. The message says that cleanup is automatic.
- **Options:** none
