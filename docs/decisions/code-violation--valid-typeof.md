# code-violation/valid-typeof

- **Rule:** `code-violation/valid-typeof`. It is a copy of the ESLint core rule `valid-typeof`. A config that sets the core rule `valid-typeof` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Invalid typeof comparison value. Compare with one of 'undefined', 'object', 'boolean', 'number', 'string', 'function', 'symbol' or 'bigint'.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
