# sonarjs/no-misleading-character-class

- **Rule:** `sonarjs/no-misleading-character-class`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The core rule `no-misleading-character-class` reports the same problem with the same message. Two rules would give two errors for one fix. The core rule stays on.
- **Options:** none
