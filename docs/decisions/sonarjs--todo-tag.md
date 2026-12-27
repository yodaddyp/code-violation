# sonarjs/todo-tag

- **Rule:** `sonarjs/todo-tag`
- **Source:** Duplicate check for the [sonarjs--recommended](sonarjs--recommended.md) preset.
- **Decision:** rejected
- **Why:** The rule [code-violation/no-comments](code-violation--no-comments.md) reports every comment, including a `TODO` comment. Two rules would give two errors for one fix. The custom rule stays on.
- **Options:** none
