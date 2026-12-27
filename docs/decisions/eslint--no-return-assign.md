# eslint/no-return-assign

- **Rule:** `no-return-assign`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-nested-assignment` is in the `sonarjs` recommended preset. It reports an assignment in a return statement too. Its message tells the agent what to do: "Extract the assignment of the variable from this expression." The core message does not. Two rules would give two errors for one fix. The `sonarjs` rule stays on.
- **Options:** none
