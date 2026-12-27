# eslint/no-this-before-super

- **Rule:** `no-this-before-super`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports `this` before `super()`, and `typescript-eslint` turns the rule off.
- **Options:** none
