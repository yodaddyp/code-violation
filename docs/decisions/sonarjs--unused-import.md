# sonarjs/unused-import

- **Rule:** `sonarjs/unused-import`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-unused-vars` (in `strictTypeChecked`) stays on, because it also reports unused variables, parameters and catch bindings. It reports unused imports too, so both rules on give two errors for one fix. A better message is a job for an agent message on `@typescript-eslint/no-unused-vars`, not for a second rule.
- **Options:** none
