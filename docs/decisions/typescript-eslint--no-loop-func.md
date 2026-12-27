# typescript-eslint/no-loop-func

- **Rule:** `@typescript-eslint/no-loop-func`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js). Airbnb sets the core rule `no-loop-func`.
- **Decision:** accepted
- **Why:** A function that is made in a loop and uses a changing variable gives surprising results. Move the function out of the loop and pass the value as an argument. This uses the `typescript-eslint` version of the core rule, because it understands TypeScript syntax.
- **Options:** none
