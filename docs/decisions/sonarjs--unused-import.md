# sonarjs/unused-import

- **Rule:** `sonarjs/unused-import`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-unused-vars` is in `strictTypeChecked`. It reports unused imports too. The `sonarjs` message is better ("Remove this unused import."), but two rules would give two errors for one fix. The `sonarjs` rule needs type information, so it is also slower.
- **Options:** none
