# sonarjs/deprecation

- **Rule:** `sonarjs/deprecation`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-deprecated` is in `strictTypeChecked` and reports the same problem. Two rules would give two errors for one fix. The `sonarjs` rule also adds a second type-checker pass. The `typescript-eslint` rule stays on.
- **Options:** none
