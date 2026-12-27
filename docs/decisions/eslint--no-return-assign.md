# eslint/no-return-assign

- **Rule:** `no-return-assign`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A `return` with an assignment looks like a typo for `===`. Assign on its own line, then return the variable.
- **Options:** `'always'`
