# eslint/camelcase

- **Rule:** `camelcase`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** Use `camelCase` for variable names. Rename `snake_case` names. Properties are not checked, so the names of an outside API can stay.
- **Options:** `{ properties: 'never', ignoreDestructuring: false }`
