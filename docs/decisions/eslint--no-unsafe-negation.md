# eslint/no-unsafe-negation

- **Rule:** `no-unsafe-negation`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports `!a in b` and `!a instanceof B`, and `typescript-eslint` turns the rule off.
- **Options:** none
