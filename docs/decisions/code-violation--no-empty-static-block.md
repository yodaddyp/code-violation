# code-violation/no-empty-static-block

- **Rule:** `code-violation/no-empty-static-block`. It is a copy of the ESLint core rule `no-empty-static-block`. A config that sets the core rule `no-empty-static-block` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected empty static block. Remove it, or put the code that it needs inside.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
