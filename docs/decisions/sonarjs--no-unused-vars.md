# sonarjs/no-unused-vars

- **Rule:** `sonarjs/no-unused-vars`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-unused-vars` is in `strictTypeChecked`. It reports the same problem, and also unused parameters and imports. The `sonarjs` message is better ("Remove the declaration of the unused variable."), but the `sonarjs` rule covers less. Two rules would give two errors for one fix, so the `sonarjs` rule is off. The `typescript-eslint` message is weaker. See "Rules to look at" in the PR.
- **Options:** none
