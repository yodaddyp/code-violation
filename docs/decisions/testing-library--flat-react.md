# testing-library/flat/react

- **Rule:** The `flat/react` preset of `eslint-plugin-testing-library`. It sets 22 rules.
- **Source:** [eslint-plugin-testing-library](https://github.com/testing-library/eslint-plugin-testing-library), version 7.16.4, peer range `^8.57.0 || ^9.0.0 || ^10.0.0`, loaded as an optional peer dependency.
- **Decision:** accepted
- **Why:** The Testing Library team maintains the plugin, and it supports ESLint 10 and flat config. The repo applies the preset only to test `.tsx` files when `react` is `true`, and turns off `no-debugging-utils` and `render-result-naming-convention`.
- **Options:** none
