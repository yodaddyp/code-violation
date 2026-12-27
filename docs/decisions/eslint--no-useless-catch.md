# eslint/no-useless-catch

- **Rule:** `no-useless-catch`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-useless-catch` reports the same problem. Its message says "Add logic to this catch clause or eliminate it and rethrow the exception automatically." The core message only says that the wrapper is unnecessary. Two rules would give two errors for one fix, so the core rule is off.
- **Options:** none
