# code-violation/no-empty-pattern

- **Rule:** `code-violation/no-empty-pattern`. It is a copy of the ESLint core rule `no-empty-pattern`. A config that sets the core rule `no-empty-pattern` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected empty {{type}} pattern. It binds no name. Name the properties that you use, or remove the pattern.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
