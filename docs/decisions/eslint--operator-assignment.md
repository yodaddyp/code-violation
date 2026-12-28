# eslint/operator-assignment

- **Rule:** `operator-assignment`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** rejected
- **Why:** The rule `unicorn/operator-assignment` is in the `unicorn` recommended preset. It reports the same problem with the same message. Two rules would give two errors for one fix. The `unicorn` rule stays on.
- **Options:** none
