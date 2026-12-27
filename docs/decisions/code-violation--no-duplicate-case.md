# code-violation/no-duplicate-case

- **Rule:** `code-violation/no-duplicate-case`. It is a copy of the ESLint core rule `no-duplicate-case`. A config that sets the core rule `no-duplicate-case` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Duplicate case label. Merge the two cases into one, or give each case a different value.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
