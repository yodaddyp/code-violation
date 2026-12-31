# testing-library/no-await-sync-events

- **Rule:** `testing-library/no-await-sync-events`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset.
- **Decision:** accepted
- **Why:** `fireEvent` is sync. An `await` before it does nothing. It also suggests that the event is async. The message names the event call and says that it needs no `await`. `@typescript-eslint/await-thenable` reports the same `await`.
- **Options:** `{ eventModules: ['fire-event'] }`. The preset sets this value. It is the default.
