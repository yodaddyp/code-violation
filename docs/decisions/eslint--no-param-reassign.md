# eslint/no-param-reassign

- **Rule:** `no-param-reassign`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A changed parameter hides the value that the caller passed. Make a new variable. The option `props` also bans changes to the properties of a parameter. The option lists only `acc` and `accumulator` as names that may change, for `reduce`.
- **Options:** `{ props: true, ignorePropertyModificationsFor: ['acc', 'accumulator'] }`
