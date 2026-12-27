# code-violation/no-global-assign

- **Rule:** `code-violation/no-global-assign`. It is a copy of the ESLint core rule `no-global-assign`. A config that sets the core rule `no-global-assign` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Read-only global '{{name}}' should not be modified. Use a new local variable with a different name.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
