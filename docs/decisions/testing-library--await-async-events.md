# testing-library/await-async-events

- **Rule:** `testing-library/await-async-events`
- **Source:** `eslint-plugin-testing-library` 7.16.4, `flat/react` preset. The repo requires this rule.
- **Decision:** accepted
- **Why:** An unawaited user event runs after the assertions. The test can pass for the wrong reason. The message is poor. It says `must be handled`, not `await`. The agent must add `await` before the event call. `@typescript-eslint/no-floating-promises` reports the same call. The rule's fix changes the function to `async` in the AST. With `@typescript-eslint/require-await` on, ESLint throws an error for the file. The repo turns that rule off for test files. See `typescript-eslint--require-await.md`.
- **Options:** `{ eventModule: 'userEvent' }`. The preset sets this value.
