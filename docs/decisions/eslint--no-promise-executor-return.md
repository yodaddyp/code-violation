# eslint/no-promise-executor-return

- **Rule:** `no-promise-executor-return`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** A value that the `Promise` executor returns is ignored. Call `resolve` and `reject`, and do not return a value. Use braces on the arrow function.
- **Options:** none
