# eslint-react/use-memo

- **Rule:** `@eslint-react/use-memo`
- **Source:** The `strict-type-checked` preset of `@eslint-react/eslint-plugin`.
- **Decision:** rejected
- **Why:** `react-hooks/use-memo` reports the same async callbacks and callbacks with parameters. `@eslint-react/use-memo` also reports a callback that returns nothing. The repo turns on `react-hooks/void-use-memo` for that case. With both plugins on, one mistake gives two errors.
- **Options:** none
