# eslint/no-const-assign

- **Rule:** `no-const-assign`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports an assignment to a `const`, and `typescript-eslint` turns the rule off.
- **Options:** none
