# code-violation/no-constant-condition

- **Rule:** `code-violation/no-constant-condition`. It is a copy of the ESLint core rule `no-constant-condition`. A config that sets the core rule `no-constant-condition` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected constant condition. The result never changes. Use a condition that can change, or remove the branch that never runs.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
