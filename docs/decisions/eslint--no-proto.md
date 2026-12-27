# eslint/no-proto

- **Rule:** `no-proto`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `__proto__` is deprecated. Use `Object.getPrototypeOf` and `Object.setPrototypeOf`.
- **Options:** none
