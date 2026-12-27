# code-violation/no-useless-catch

- **Rule:** `code-violation/no-useless-catch`. It is a copy of the ESLint core rule `no-useless-catch`. A config that sets the core rule `no-useless-catch` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  - `unnecessaryCatchClause`:
    ```text
    Unnecessary catch clause. It only throws the error again. Remove the `catch` clause, or handle the error in it.
    ```
  - `unnecessaryCatch`:
    ```text
    Unnecessary try/catch wrapper. It only throws the error again. Remove the `try` and the `catch`, or handle the error in the `catch`.
    ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
