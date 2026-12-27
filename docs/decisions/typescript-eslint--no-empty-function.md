# typescript-eslint/no-empty-function

- **Rule:** `@typescript-eslint/no-empty-function`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js). Airbnb sets the core rule `no-empty-function`.
- **Decision:** accepted
- **Why:** An empty function hides a missing implementation. Write the real code, or throw an error that says that the code is not written. A stub such as `() => {}` is an error. This uses the `typescript-eslint` version of the core rule, because it understands constructors with parameter properties.
- **Options:** none
