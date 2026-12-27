# code-violation/no-unsafe-optional-chaining

- **Rule:** `code-violation/no-unsafe-optional-chaining`. It is a copy of the ESLint core rule `no-unsafe-optional-chaining`. A config that sets the core rule `no-unsafe-optional-chaining` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unsafe usage of optional chaining. If the chain short-circuits to `undefined`, this code throws a TypeError. Check the value first, or use `??` to give a default.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
