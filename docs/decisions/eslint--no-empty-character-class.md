# eslint/no-empty-character-class

- **Rule:** `no-empty-character-class`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-empty-character-class` reports the same problem. Its message says "Rework this empty character class that does not match anything." The core message is only "Empty class." Two rules would give two errors for one fix, so the core rule is off.
- **Options:** none
