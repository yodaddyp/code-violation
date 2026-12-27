# eslint/no-label-var

- **Rule:** `no-label-var`
- **Source:** [Airbnb `variables.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/variables.js).
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-labels` is in the `sonarjs` recommended preset. It reports every label, so it also covers this problem. Its message tells the agent what to do: "Refactor the code to remove this label and the need for it." The core message does not. Two rules would give two errors for one fix. The `sonarjs` rule stays on.
- **Options:** none
