# eslint/no-useless-computed-key

- **Rule:** `no-useless-computed-key`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** accepted
- **Why:** A computed key with a literal does nothing. Write `{ a: 1 }` and not `{ ['a']: 1 }`.
- **Options:** none
