# testing-library/await-async-events

- **Rule:** `testing-library/await-async-events`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** An unawaited user event runs after the assertions, so the test can pass for the wrong reason. The agent adds `await` before the event call; the repo turns off `@typescript-eslint/require-await` for test files because the rule's fix crashes it (see `typescript-eslint--require-await.md`).
- **Options:** `{ eventModule: 'userEvent' }`. The preset sets this value.
