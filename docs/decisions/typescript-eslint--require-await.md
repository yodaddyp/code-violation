# typescript-eslint/require-await

- **Rule:** `@typescript-eslint/require-await`
- **Source:** The `strict-type-checked` preset of `typescript-eslint`. See [typescript-eslint--strict-type-checked.md](typescript-eslint--strict-type-checked.md).
- **Decision:** accepted
- **Why:** Off for `.test.tsx`, `.spec.tsx` and `__tests__` `.tsx` files when `react` is `true`. `testing-library/await-async-events` and `testing-library/await-async-utils` make a sync function `async` in the AST, and this rule then crashes.
- **Options:** none
