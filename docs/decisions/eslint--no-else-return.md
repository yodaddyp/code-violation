# eslint/no-else-return

- **Rule:** `no-else-return`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** An `else` after a `return` adds one level of nesting for no reason. Remove the `else` and move its body out of the block.
- **Options:** `{ allowElseIf: false }`
