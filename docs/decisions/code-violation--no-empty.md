# code-violation/no-empty

- **Rule:** `code-violation/no-empty`. It is a copy of the ESLint core rule `no-empty`. A config that sets the core rule `no-empty` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Empty {{type}} statement. Remove it, or put the code that it needs inside. In a `catch` block, handle the error or throw a new error with the caught error as its `cause`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
