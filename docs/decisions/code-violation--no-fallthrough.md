# code-violation/no-fallthrough

- **Rule:** `code-violation/no-fallthrough`. It is a copy of the ESLint core rule `no-fallthrough`. A config that sets the core rule `no-fallthrough` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  - `case`:
    ```text
    Expected a 'break' statement before 'case'. End the previous case with `break` or `return`. To share code between cases, list the labels one after the other with no code between them.
    ```
  - `default`:
    ```text
    Expected a 'break' statement before 'default'. End the previous case with `break` or `return`. To share code between cases, list the labels one after the other with no code between them.
    ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
