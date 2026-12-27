# eslint/guard-for-in

- **Rule:** `guard-for-in`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A `for...in` loop also visits inherited keys. Loop over `Object.keys`, `Object.values` or `Object.entries` instead. Use an array method on the result.
- **Options:** none
