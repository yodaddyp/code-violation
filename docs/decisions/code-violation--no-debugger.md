# code-violation/no-debugger

- **Rule:** `code-violation/no-debugger`. It is a copy of the ESLint core rule `no-debugger`. A config that sets the core rule `no-debugger` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected 'debugger' statement. Remove it. To inspect a value, write a test that asserts the value.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
