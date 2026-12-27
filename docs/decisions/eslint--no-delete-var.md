# eslint/no-delete-var

- **Rule:** `no-delete-var`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-delete-var` reports the same problem. Its message says "Remove this delete operator or pass an object property to it." The core message only states the fault. Two rules would give two errors for one fix, so the core rule is off.
- **Options:** none
