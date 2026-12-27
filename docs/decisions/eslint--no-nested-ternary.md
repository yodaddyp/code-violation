# eslint/no-nested-ternary

- **Rule:** `no-nested-ternary`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** rejected
- **Why:** The rule `sonarjs/no-nested-conditional` is in the `sonarjs` recommended preset. It reports the same problem. Its message tells the agent what to do: "Extract this nested ternary operation into an independent statement." The core message does not. Two rules would give two errors for one fix. The `sonarjs` rule stays on.
- **Options:** none
