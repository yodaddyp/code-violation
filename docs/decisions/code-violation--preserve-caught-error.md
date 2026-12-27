# code-violation/preserve-caught-error

- **Rule:** `code-violation/preserve-caught-error`. It is a copy of the ESLint core rule `preserve-caught-error`. A config that sets the core rule `preserve-caught-error` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  - `missingCause`:
    ```text
    The new error does not carry the caught error. Pass it as the cause, for example `new Error(message, { cause: error })`.
    ```
  - `incorrectCause`:
    ```text
    The `cause` of the new error is not the caught error. Pass the caught error, for example `new Error(message, { cause: error })`.
    ```
  - `caughtErrorShadowed`:
    ```text
    A closer variable hides the caught error, so `cause` holds a different value. Rename the closer variable, then pass the caught error as the `cause`.
    ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
