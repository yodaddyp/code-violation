# eslint-react/set-state-in-render

- **Rule:** `@eslint-react/set-state-in-render`
- **Source:** The `strict-type-checked` preset of `@eslint-react/eslint-plugin`.
- **Decision:** rejected
- **Why:** `react-hooks/set-state-in-render` makes the same check. With both rules on, one mistake gives two errors. The repo keeps the rule from the official React plugin.
- **Options:** none
