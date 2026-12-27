# eslint/no-else-return

- **Rule:** `no-else-return`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `unicorn/no-useless-else` is in the `unicorn` recommended preset. It reports the same problem, also after `throw`, `continue` and `break`, and after `else if`. Two rules would give two errors for one fix. The `unicorn` rule stays on.
- **Options:** none
