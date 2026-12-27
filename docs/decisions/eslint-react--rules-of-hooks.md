# eslint-react/rules-of-hooks

- **Rule:** `@eslint-react/rules-of-hooks`
- **Source:** The `strict-type-checked` preset of `@eslint-react/eslint-plugin`.
- **Decision:** rejected
- **Why:** `react-hooks/rules-of-hooks` makes the same check. With both rules on, one mistake gives two errors. The repo keeps the rule from the official React plugin.
- **Options:** none
