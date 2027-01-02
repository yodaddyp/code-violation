# testing-library/no-await-sync-events

- **Rule:** `testing-library/no-await-sync-events`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `fireEvent` is sync, so an `await` before it does nothing and suggests that the event is async. The agent removes the `await`.
- **Options:** `{ eventModules: ['fire-event'] }`. The preset sets this value. It is the default.
