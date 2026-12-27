# code-violation/no-unsafe-finally

- **Rule:** `code-violation/no-unsafe-finally`. It is a copy of the ESLint core rule `no-unsafe-finally`. A config that sets the core rule `no-unsafe-finally` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unsafe usage of {{nodeType}} in a `finally` block. It replaces the result of the `try` block. Move it out of the `finally` block.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
