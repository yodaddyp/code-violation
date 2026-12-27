# sonarjs/no-control-regex

- **Rule:** `sonarjs/no-control-regex`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The core rule `no-control-regex` reports the same problem with the same message. Two rules would give two errors for one fix. The core rule stays on.
- **Options:** none
