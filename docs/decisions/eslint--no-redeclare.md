# eslint/no-redeclare

- **Rule:** `no-redeclare`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a name that is declared twice, and `typescript-eslint` turns the rule off.
- **Options:** none
