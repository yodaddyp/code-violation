# typescript-eslint/require-await

- **Rule:** `@typescript-eslint/require-await`
- **Source:** The `strict-type-checked` preset of `typescript-eslint`. See [typescript-eslint--strict-type-checked.md](typescript-eslint--strict-type-checked.md).
- **Decision:** rejected for `**/*.test.tsx`, `**/*.spec.tsx` and `**/__tests__/**/*.tsx` when `react` is `true`. Accepted everywhere else.
- **Why:** `testing-library/await-async-events` and `testing-library/await-async-utils` make a sync function `async` in the AST, and `@typescript-eslint/require-await` then crashes. The exemption covers every file the Testing Library rules lint, because the crash can occur in any of them.
- **Options:** none
