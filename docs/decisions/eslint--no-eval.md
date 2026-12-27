# eslint/no-eval

- **Rule:** `no-eval`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `eval` runs a string as code. It is a security risk and hides code from tools. Call the function directly, or use a lookup object.
- **Options:** none
