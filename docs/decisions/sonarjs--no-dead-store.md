# sonarjs/no-dead-store

- **Rule:** `sonarjs/no-dead-store`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The core rule `no-useless-assignment` is in the `eslint` recommended preset and reports the same problem. Two rules would give two errors for one fix. The core rule stays on.
- **Options:** none
