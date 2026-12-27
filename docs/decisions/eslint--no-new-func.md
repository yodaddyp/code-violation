# eslint/no-new-func

- **Rule:** `no-new-func`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `new Function` runs a string as code, like `eval`. Write the function in code.
- **Options:** none
