# code-violation/no-useless-assignment

- **Rule:** `code-violation/no-useless-assignment`. It is a copy of the ESLint core rule `no-useless-assignment`. A config that sets the core rule `no-useless-assignment` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  The code never reads the value that it assigns to '{{name}}'. Remove the assignment, or use the value.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
