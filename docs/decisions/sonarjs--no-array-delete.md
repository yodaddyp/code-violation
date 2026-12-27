# sonarjs/no-array-delete

- **Rule:** `sonarjs/no-array-delete`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-array-delete` is in `strictTypeChecked` and reports the same problem. Its message names the fix: use `array.splice()`. Two rules would give two errors for one fix. The `typescript-eslint` rule stays on.
- **Options:** none
