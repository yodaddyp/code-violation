# typescript-eslint/no-shadow

- **Rule:** `@typescript-eslint/no-shadow`
- **Source:** [Airbnb `variables.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/variables.js). Airbnb sets the core rule `no-shadow`.
- **Decision:** accepted
- **Why:** A variable that has the name of an outer variable makes the reader guess which one is meant. Use a different name. This uses the `typescript-eslint` version of the core rule, because it understands types and enums.
- **Options:** none
