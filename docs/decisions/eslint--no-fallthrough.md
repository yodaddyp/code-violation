# eslint/no-fallthrough

- **Rule:** `no-fallthrough`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-fallthrough` reports the same problem. Its message tells the agent what to do: "End this switch case with an unconditional break, continue, return or throw statement." The core message does not. Two rules would give two errors for one fix, so the core rule is off.
- **Options:** none
