# eslint/no-setter-return

- **Rule:** `no-setter-return`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a setter that returns a value, and `typescript-eslint` turns the rule off.
- **Options:** none
