# testing-library/no-wait-for-snapshot

- **Rule:** `testing-library/no-wait-for-snapshot`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A snapshot inside `waitFor` runs on each retry. It can record a state that is not final. The message says that no snapshot is allowed in `waitFor`. It does not name a replacement.
- **Options:** none
