# eslint/no-useless-return

- **Rule:** `no-useless-return`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-redundant-jump` is in the `sonarjs` recommended preset. It reports the same problem, also for `continue`. Its message tells the agent what to do: "Remove this return that does not affect the flow of execution." The core message does not. Two rules would give two errors for one fix. The `sonarjs` rule stays on.
- **Options:** none
