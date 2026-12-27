# code-violation/no-sparse-arrays

- **Rule:** `code-violation/no-sparse-arrays`. It is a copy of the ESLint core rule `no-sparse-arrays`. A config that sets the core rule `no-sparse-arrays` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected comma in the middle of the array. Remove the extra comma, or write `undefined` for the empty slot.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
