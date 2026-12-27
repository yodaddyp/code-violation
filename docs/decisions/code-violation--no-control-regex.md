# code-violation/no-control-regex

- **Rule:** `code-violation/no-control-regex`. It is a copy of the ESLint core rule `no-control-regex`. A config that sets the core rule `no-control-regex` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  Unexpected control character(s) in the regular expression: {{controlChars}}. Remove them from the pattern. To match a tab or a newline, write `\t` or `\n`.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
