# eslint/no-undef

- **Rule:** `no-undef`
- **Source:** [Airbnb `variables.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/variables.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports unknown names, and `typescript-eslint` turns the rule off.
- **Options:** none
