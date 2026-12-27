# eslint/no-self-compare

- **Rule:** `no-self-compare`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A comparison of a value with itself is always the same, or it is a hidden `NaN` test. Use `Number.isNaN(value)`.
- **Options:** none
