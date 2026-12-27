# eslint/consistent-return

- **Rule:** `consistent-return`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A function that sometimes returns a value and sometimes returns nothing hides a missing branch. Return a value on each path, or return nothing on each path.
- **Options:** none
