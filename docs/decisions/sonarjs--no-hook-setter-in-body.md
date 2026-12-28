# sonarjs/no-hook-setter-in-body

- **Rule:** `sonarjs/no-hook-setter-in-body`
- **Source:** The `recommended` preset of `eslint-plugin-sonarjs`. See [sonarjs--recommended.md](sonarjs--recommended.md).
- **Decision:** rejected
- **Why:** `react-hooks/set-state-in-render` makes the same check, so one mistake gives two errors. The `react-hooks` message lists the ways to fix the code. The rule applies to `**/*.tsx` files only.
- **Options:** none
