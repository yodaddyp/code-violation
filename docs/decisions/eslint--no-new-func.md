# eslint/no-new-func

- **Rule:** `no-new-func`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-implied-eval` is in the `strictTypeChecked` preset. It reports the same problem. Its message tells the agent what to do: "Do not use the Function constructor to create functions." The core message only names the problem. Two rules would give two errors for one fix. The `typescript-eslint` rule stays on.
- **Options:** none
