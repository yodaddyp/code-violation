# sonarjs/no-gratuitous-expressions

- **Rule:** `sonarjs/no-gratuitous-expressions`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-unnecessary-condition` is in `strictTypeChecked` and reports the same problem, and more, because it uses type information. Two rules would give two errors for one fix. The `typescript-eslint` rule stays on.
- **Options:** none
