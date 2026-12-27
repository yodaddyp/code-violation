# code-violation/no-unexpected-multiline

- **Rule:** `code-violation/no-unexpected-multiline`. It is a copy of the ESLint core rule `no-unexpected-multiline`. A config that sets the core rule `no-unexpected-multiline` sets this rule instead.
- **Source:** The `@eslint/js` `recommended` preset sets the core rule. See [eslint--recommended.md](eslint--recommended.md).
- **Decision:** accepted
- **Message:**
  - `function`:
    ```text
    Unexpected newline between a function and `(`. The call joins the two lines. Put the `(` on the same line as the function, or end the previous line with `;`.
    ```
  - `property`:
    ```text
    Unexpected newline between an object and `[`. The access joins the two lines. Put the `[` on the same line as the object, or end the previous line with `;`.
    ```
  - `taggedTemplate`:
    ```text
    Unexpected newline between a template tag and its template literal. Put them on the same line, or end the previous line with `;`.
    ```
  - `division`:
    ```text
    Unexpected newline between the numerator and the division operator. Put the `/` on the same line as the numerator, or end the previous line with `;`.
    ```
- **Why:** The core message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The copy runs the same checks with the same severity.
- **Options:** none
