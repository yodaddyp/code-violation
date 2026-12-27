# eslint/no-iterator

- **Rule:** `no-iterator`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `__iterator__` is an old feature that no engine supports. Use `Symbol.iterator`.
- **Options:** none
