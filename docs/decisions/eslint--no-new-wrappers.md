# eslint/no-new-wrappers

- **Rule:** `no-new-wrappers`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `new String`, `new Number` and `new Boolean` make objects, not values. Use the plain literal, or call `String(value)`.
- **Options:** none
