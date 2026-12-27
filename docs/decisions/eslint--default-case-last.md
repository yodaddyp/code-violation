# eslint/default-case-last

- **Rule:** `default-case-last`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `sonarjs/prefer-default-last` is in the `sonarjs` recommended preset. It reports the same problem. Its message tells the agent what to do: "Move this default clause to the end of this switch statement." The core message does not. Two rules would give two errors for one fix. The `sonarjs` rule stays on.
- **Options:** none
