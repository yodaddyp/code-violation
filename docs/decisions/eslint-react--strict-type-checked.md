# eslint-react/strict-type-checked

- **Rule:** The `@eslint-react/eslint-plugin` `strict-type-checked` preset. It sets many `@eslint-react/*` rules.
- **Source:** [@eslint-react](https://eslint-react.xyz). The ESLint React team maintains the preset.
- **Decision:** accepted
- **Why:** It is the strictest preset for TypeScript. It uses type information, for example in `@eslint-react/no-leaked-conditional-rendering`. The repo already uses type information for all code. The plugin supports ESLint 10, but `eslint-plugin-react` does not. The repo applies the preset to `**/*.tsx` files only, through the `react` option. The preset sets many rules to `warn`. The repo sets all of them to `error`, because agents ignore warnings. The preset repeats nine rules of `eslint-plugin-react-hooks`. The repo turns these nine off, each with its own record.
- **Options:** none
