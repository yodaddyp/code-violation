# eslint/no-undef-init

- **Rule:** `no-undef-init`
- **Source:** [Airbnb `variables.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/variables.js).
- **Decision:** accepted
- **Why:** Initialising a variable with `undefined` is the same as leaving it empty. Remove the `= undefined`.
- **Options:** none
