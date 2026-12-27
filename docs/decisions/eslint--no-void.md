# eslint/no-void

- **Rule:** `no-void`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** The `void` operator hides an unused value. Handle the promise with `await`, or return it. The message says only that `void` is not allowed.
- **Options:** none
