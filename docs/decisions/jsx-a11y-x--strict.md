# jsx-a11y-x/strict

- **Rule:** The `eslint-plugin-jsx-a11y-x` `strict` preset. It sets many `jsx-a11y-x/*` rules.
- **Source:** [eslint-plugin-jsx-a11y-x](https://github.com/eslint-community/eslint-plugin-jsx-a11y-x). The `eslint-community` organization maintains the plugin. It forks `eslint-plugin-jsx-a11y`.
- **Decision:** accepted
- **Why:** `eslint-plugin-jsx-a11y` does not support ESLint 10. This fork does. It has the same rules, with the same names, and a regular release history. The `strict` preset has fewer allowed exceptions than `recommended`, for example no extra event handlers on non-interactive elements. Agents must write accessible markup, so the stricter preset fits.
- **Options:** none
