# react-hooks/recommended

- **Rule:** The `eslint-plugin-react-hooks` `recommended` flat preset. It sets many `react-hooks/*` rules.
- **Source:** [eslint-plugin-react-hooks](https://react.dev/reference/eslint-plugin-react-hooks). The React team maintains the preset.
- **Decision:** accepted
- **Why:** The React team maintains it. It checks the rules of hooks and the rules of the React Compiler. It supports ESLint 10, but `eslint-plugin-react` does not. The repo applies it to `**/*.tsx` files only, through the `react` option. The preset sets `exhaustive-deps`, `incompatible-library` and `unsupported-syntax` to `warn`. The repo sets them to `error`, because agents ignore warnings.
- **Options:** none
