# typescript-eslint/default-param-last

- **Rule:** `@typescript-eslint/default-param-last`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js). Airbnb sets the core rule `default-param-last`.
- **Decision:** accepted
- **Why:** A parameter with a default value before a required one forces the caller to pass `undefined`. Put the parameters with defaults last. This uses the `typescript-eslint` version of the core rule, because it understands optional parameters.
- **Options:** none
