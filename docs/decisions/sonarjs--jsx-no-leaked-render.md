# sonarjs/jsx-no-leaked-render

- **Rule:** `sonarjs/jsx-no-leaked-render`
- **Source:** The `recommended` preset of `eslint-plugin-sonarjs`. See [sonarjs--recommended.md](sonarjs--recommended.md).
- **Decision:** rejected
- **Why:** `@eslint-react/no-leaked-conditional-rendering` makes the same check, so one mistake gives two errors. The `@eslint-react` rule uses type information. It also reports a value of type `number | undefined`, which the `sonarjs` rule does not. The rule applies to `**/*.tsx` files only.
- **Options:** none
