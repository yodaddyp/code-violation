# eslint/no-constructor-return

- **Rule:** `no-constructor-return`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A constructor that returns a value gives a surprise to the caller. Remove the `return`, or use a factory function.
- **Options:** none
