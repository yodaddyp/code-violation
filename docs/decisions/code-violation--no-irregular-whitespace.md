# code-violation/no-irregular-whitespace

- **Rule:** `code-violation/no-irregular-whitespace`. It is a copy of the ESLint core rule `no-irregular-whitespace`. A config that sets the core rule `no-irregular-whitespace` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Irregular whitespace is not allowed. Replace it with a normal space.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
