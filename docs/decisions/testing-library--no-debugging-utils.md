# testing-library/no-debugging-utils

- **Rule:** `testing-library/no-debugging-utils`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** rejected
- **Why:** The `sonarjs/no-debug-commands-in-ui-tests` rule already reports the same calls. Those calls are `screen.debug`, `logTestingPlaygroundURL`, `prettyDOM` and `logRoles`. The sonarjs message is clear: `Remove this debug command from the test.` The testing-library message is `Unexpected debug statement`, which does not say what to do. The repo keeps the sonarjs rule.
- **Options:** none
