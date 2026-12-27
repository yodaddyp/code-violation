# eslint/getter-return

- **Rule:** `getter-return`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a getter that does not return, and `typescript-eslint` turns the rule off.
- **Options:** none
