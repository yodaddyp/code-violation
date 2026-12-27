# code-violation/no-extra-boolean-cast

- **Rule:** `code-violation/no-extra-boolean-cast`. It is a copy of the ESLint core rule `no-extra-boolean-cast`. A config that sets the core rule `no-extra-boolean-cast` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  - `unexpectedCall`:
    ```text
    Redundant `Boolean` call. The condition already converts the value. Remove `Boolean(...)` and use the value.
    ```
  - `unexpectedNegation`:
    ```text
    Redundant double negation. The condition already converts the value. Remove the `!!` and use the value.
    ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
