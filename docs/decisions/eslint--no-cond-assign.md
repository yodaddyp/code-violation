# eslint/no-cond-assign

- **Rule:** `no-cond-assign`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** An assignment in a condition looks like a typo for `===`. Move the assignment to its own statement. Use the option `always`, so that extra parentheses do not allow the assignment.
- **Options:** `'always'`
