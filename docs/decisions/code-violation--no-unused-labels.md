# code-violation/no-unused-labels

- **Rule:** `code-violation/no-unused-labels`. It is a copy of the ESLint core rule `no-unused-labels`. A config that sets the core rule `no-unused-labels` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  The label '{{name}}:' is never used. Remove the label.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
