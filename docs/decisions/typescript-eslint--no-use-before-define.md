# typescript-eslint/no-use-before-define

- **Rule:** `@typescript-eslint/no-use-before-define`
- **Source:** [Airbnb `variables.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/variables.js). Airbnb sets the core rule `no-use-before-define`.
- **Decision:** accepted
- **Why:** A name that is used before its definition makes the module hard to read from top to bottom. Define the name first. This uses the `typescript-eslint` version of the core rule, because it understands types.
- **Options:** `{ functions: true, classes: true, variables: true }`
