# eslint/no-func-assign

- **Rule:** `no-func-assign`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports an assignment to a function name, and `typescript-eslint` turns the rule off.
- **Options:** none
