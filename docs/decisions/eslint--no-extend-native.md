# eslint/no-extend-native

- **Rule:** `no-extend-native`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** Changing a built-in prototype changes it for all code. Write a named helper function instead.
- **Options:** none
