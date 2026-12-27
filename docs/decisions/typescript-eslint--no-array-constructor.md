# typescript-eslint/no-array-constructor

- **Rule:** `@typescript-eslint/no-array-constructor`
- **Source:** The `typescript-eslint` `strictTypeChecked` preset sets the rule. See [typescript-eslint--strict-type-checked.md](typescript-eslint--strict-type-checked.md).
- **Decision:** accepted
- **Message:**
  ```text
  Do not call the `Array` constructor. Write an array literal, for example `[first, second]`.
  ```
- **Why:** The rule message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The rule keeps its ID, severity and checks.
- **Options:** none
