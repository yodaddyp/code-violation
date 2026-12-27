# eslint/no-useless-concat

- **Rule:** `no-useless-concat`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `unicorn/no-useless-concat` is in the `unicorn` recommended preset. It reports the same problem. Its message tells the agent what to do: "Do not concatenate two literals, combine them into one." The core message does not. Two rules would give two errors for one fix. The `unicorn` rule stays on.
- **Options:** none
