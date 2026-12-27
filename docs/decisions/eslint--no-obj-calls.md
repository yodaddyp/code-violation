# eslint/no-obj-calls

- **Rule:** `no-obj-calls`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a call to `Math` or `JSON`, and `typescript-eslint` turns the rule off.
- **Options:** none
