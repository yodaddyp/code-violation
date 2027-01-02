# typescript-eslint/require-await

- **Rule:** `@typescript-eslint/require-await`
- **Source:** The `strict-type-checked` preset of `typescript-eslint`. See [typescript-eslint--strict-type-checked.md](typescript-eslint--strict-type-checked.md).
- **Decision:** rejected for `**/*.test.tsx`, `**/*.spec.tsx` and `**/__tests__/**/*.tsx` when `react` is `true`. Accepted everywhere else.
- **Why:** `testing-library/await-async-events` changes an async function in the AST when it reports a missing `await`. This rule then throws an internal error, and ESLint stops for that file. The repo turns this rule off for `**/*.test.tsx`, `**/*.spec.tsx` and `**/__tests__/**/*.tsx`. Every file in those three globs then loses the check for an `async` function without `await`, helpers in `__tests__` included. The exemption must cover the same files as the Testing Library rules, because the crash can occur in any file that `await-async-events` lints. The Testing Library rules still report unawaited test calls.
- **Options:** none
