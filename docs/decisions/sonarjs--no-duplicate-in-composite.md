# sonarjs/no-duplicate-in-composite

- **Rule:** `sonarjs/no-duplicate-in-composite`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-duplicate-type-constituents` is in `strictTypeChecked` and reports the same problem. Two rules would give two errors for one fix. The `typescript-eslint` rule stays on.
- **Options:** none
