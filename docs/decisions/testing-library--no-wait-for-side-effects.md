# testing-library/no-wait-for-side-effects

- **Rule:** `testing-library/no-wait-for-side-effects`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** `waitFor` runs its callback many times. An event call inside the callback runs on every retry. The message says to avoid side effects. It does not say where to move the call. The agent must move the event call before `waitFor`.
- **Options:** none
