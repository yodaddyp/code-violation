# code-violation/no-self-assign

- **Rule:** `code-violation/no-self-assign`. It is a copy of the ESLint core rule `no-self-assign`. A config that sets the core rule `no-self-assign` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  '{{name}}' is assigned to itself. Remove the assignment, or assign the value that you mean.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
