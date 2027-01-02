# testing-library/no-wait-for-side-effects

- **Rule:** `testing-library/no-wait-for-side-effects`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** `waitFor` runs its callback many times, so an event call inside it runs on every retry. The agent moves the event call before `waitFor`.
- **Options:** none
