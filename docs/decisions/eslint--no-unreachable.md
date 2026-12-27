# eslint/no-unreachable

- **Rule:** `no-unreachable`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** Code after `return`, `throw`, `break` or `continue` never runs. Remove it. `typescript-eslint` turns the rule off because the TypeScript compiler can report it. But `tsconfig.json` does not make unreachable code an error, so this rule stays on.
- **Options:** none
