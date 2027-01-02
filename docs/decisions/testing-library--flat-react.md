# testing-library/flat/react

- **Rule:** The `flat/react` preset of `eslint-plugin-testing-library`. It sets 22 rules.
- **Source:** [eslint-plugin-testing-library](https://github.com/testing-library/eslint-plugin-testing-library), version 7.16.4. The Testing Library team maintains the plugin.
- **Decision:** accepted
- **Why:** The plugin supports ESLint 10 and flat config. Its peer range is `^8.57.0 || ^9.0.0 || ^10.0.0`. The repo loads it only with `react: true`, as an optional peer dependency. The repo applies the preset to `**/*.test.tsx`, `**/*.spec.tsx` and `**/__tests__/**/*.tsx` only. The repo accepts 20 of the 22 rules. It turns off `no-debugging-utils` (preset: `warn`) and `render-result-naming-convention` (preset: `error`). Each rule has its own record.
- **Options:** none
