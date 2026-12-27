# code-violation/for-direction

- **Rule:** `code-violation/for-direction`. It is a copy of the ESLint core rule `for-direction`. A config that sets the core rule `for-direction` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  The update clause moves the loop variable away from the end condition, so the loop never ends. Change the update, for example use `index++` for `index < length`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
