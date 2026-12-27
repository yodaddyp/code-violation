# eslint/no-continue

- **Rule:** `no-continue`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** A `continue` makes a loop body hard to follow. Use `filter` to remove the items to skip, then use `forEach` or `map` on the result. The message says only that `continue` is not allowed.
- **Options:** none
