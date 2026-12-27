# code-violation/no-loss-of-precision

- **Rule:** `code-violation/no-loss-of-precision`. It is a copy of the ESLint core rule `no-loss-of-precision`. A config that sets the core rule `no-loss-of-precision` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  This number literal loses precision at runtime. Use a number that a double can hold, or write a `BigInt` literal such as `9007199254740993n`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
