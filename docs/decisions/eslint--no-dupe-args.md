# eslint/no-dupe-args

- **Rule:** `no-dupe-args`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a parameter that is declared twice, and `typescript-eslint` turns the rule off.
- **Options:** none
