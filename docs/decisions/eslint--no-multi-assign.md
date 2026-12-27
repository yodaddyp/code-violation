# eslint/no-multi-assign

- **Rule:** `no-multi-assign`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** A chained assignment makes a hidden global when a name is not declared. Write one assignment for each statement.
- **Options:** none
