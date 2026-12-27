# code-violation/no-unassigned-vars

- **Rule:** `code-violation/no-unassigned-vars`. It is a copy of the ESLint core rule `no-unassigned-vars`. A config that sets the core rule `no-unassigned-vars` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  ```text
  '{{name}}' is always 'undefined' because the code never assigns it. Assign a value, or remove the variable.
  ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
