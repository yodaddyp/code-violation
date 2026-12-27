# code-violation/no-compare-neg-zero

- **Rule:** `code-violation/no-compare-neg-zero`. It is a copy of the ESLint core rule `no-compare-neg-zero`. The core rule is `off`.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Do not compare against -0 with the '{{operator}}' operator. It cannot tell -0 from 0. Use `Object.is(value, -0)`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
