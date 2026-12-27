# code-violation/no-empty-character-class

- **Rule:** `code-violation/no-empty-character-class`. It is a copy of the ESLint core rule `no-empty-character-class`. A config that sets the core rule `no-empty-character-class` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Empty character class `[]`. It never matches. Put characters inside the class, or remove it.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
