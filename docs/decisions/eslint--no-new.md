# eslint/no-new

- **Rule:** `no-new`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A `new` call that does not keep its result runs only for a side effect. Call a function instead, or keep the result in a variable. The message does not say this, so read this record.
- **Options:** none
