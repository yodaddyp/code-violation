# typescript-eslint/no-array-delete

- **Rule:** `@typescript-eslint/no-array-delete`
- **Source:** The `typescript-eslint` `strictTypeChecked` preset sets the rule. See [typescript-eslint--strict-type-checked.md](typescript-eslint--strict-type-checked.md).
- **Decision:** accepted
- **Message:**
  ```text
  Do not use `delete` on an array element. It leaves a hole in the array. Use `array.splice(index, 1)`, or `array.filter(...)` to make a new array.
  ```
- **Why:** The rule message says what is wrong. It does not say what to do instead. An agent sees the lint message only. The package replaces the message with one that names the fix. The rule keeps its ID, severity and checks.
- **Options:** none
