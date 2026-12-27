# eslint/no-unneeded-ternary

- **Rule:** `no-unneeded-ternary`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** A ternary that returns `true` or `false` repeats the condition. Use the condition itself, or `Boolean(condition)`.
- **Options:** `{ defaultAssignment: false }`
