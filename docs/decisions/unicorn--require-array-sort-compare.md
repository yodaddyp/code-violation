# unicorn/require-array-sort-compare

- **Rule:** `unicorn/require-array-sort-compare`
- **Source:** Duplicate check for the [unicorn--recommended](unicorn--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-alphabetical-sort` reports the same `sort()` or `toSorted()` call with no compare function, so both rules on give two errors for one fix. The `sonarjs` rule uses type information: for an array of strings, its message tells the agent to compare with `String.localeCompare`.
- **Options:** none
