# eslint/no-bitwise

- **Rule:** `no-bitwise`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** A bitwise operator is often a typo for `&&` or `||`. Use a logical operator, or a named helper that explains the bit work. The message says only that the operator is not allowed.
- **Options:** none
