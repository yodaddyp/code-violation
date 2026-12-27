# code-violation/no-case-declarations

- **Rule:** `code-violation/no-case-declarations`. It is a copy of the ESLint core rule `no-case-declarations`. A config that sets the core rule `no-case-declarations` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected lexical declaration in a case block. Move the case body into a named function, or wrap it in `{}` braces.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
