# typescript-eslint/no-unused-vars

- **Rule:** `@typescript-eslint/no-unused-vars`
- **Source:** [Airbnb `variables.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/variables.js). Airbnb sets the core rule `no-unused-vars`.
- **Decision:** accepted
- **Why:** An unused variable is dead code. Remove it. The preset turns the rule on without options. This adds `ignoreRestSiblings`, so a rest pattern can drop keys, for example `const { id, ...rest } = item`.
- **Options:** `{ vars: 'all', args: 'after-used', ignoreRestSiblings: true }`
