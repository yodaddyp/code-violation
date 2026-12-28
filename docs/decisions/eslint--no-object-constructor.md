# eslint/no-object-constructor

- **Rule:** `no-object-constructor`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js). Airbnb sets the core rule `no-new-object`.
- **Decision:** accepted
- **Why:** Write `{}` and not `new Object()`. Airbnb sets `no-new-object`. ESLint deprecates that rule and replaces it with this one.
- **Options:** none
