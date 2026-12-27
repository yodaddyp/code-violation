# code-violation/require-yield

- **Rule:** `code-violation/require-yield`. It is a copy of the ESLint core rule `require-yield`. A config that sets the core rule `require-yield` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  This generator function has no 'yield'. Add a `yield`, or change it to a normal function without the `*`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
