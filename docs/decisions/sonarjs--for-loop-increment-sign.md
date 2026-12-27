# sonarjs/for-loop-increment-sign

- **Rule:** `sonarjs/for-loop-increment-sign`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The core rule `for-direction` reports the same problem. Two rules would give two errors for one fix. The core rule stays on.
- **Options:** none
