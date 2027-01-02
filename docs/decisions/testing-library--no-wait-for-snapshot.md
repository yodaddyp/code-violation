# testing-library/no-wait-for-snapshot

- **Rule:** `testing-library/no-wait-for-snapshot`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** A snapshot inside `waitFor` runs on each retry and can record a state that is not final. The agent waits for the final state first, then takes the snapshot outside `waitFor`.
- **Options:** none
