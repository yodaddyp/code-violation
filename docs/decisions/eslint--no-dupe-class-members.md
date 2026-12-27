# eslint/no-dupe-class-members

- **Rule:** `no-dupe-class-members`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a class member that is declared twice, and `typescript-eslint` turns the rule off.
- **Options:** none
