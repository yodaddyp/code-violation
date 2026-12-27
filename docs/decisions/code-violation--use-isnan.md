# code-violation/use-isnan

- **Rule:** `code-violation/use-isnan`. It is a copy of the ESLint core rule `use-isnan`. A config that sets the core rule `use-isnan` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Do not compare with NaN. The result is never true. Use `Number.isNaN(value)`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
