# eslint/no-labels

- **Rule:** `no-labels`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A label is a form of `goto`. Extract the inner loop into a named function and use `return` to leave early.
- **Options:** `{ allowLoop: false, allowSwitch: false }`
