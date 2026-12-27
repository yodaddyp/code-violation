# eslint/no-new

- **Rule:** `no-new`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `sonarjs/constructor-for-side-effects` is in the `sonarjs` recommended preset. It reports the same problem. Its message tells the agent what to do: "Either remove this useless object instantiation or use it." The core message does not. Two rules would give two errors for one fix. The `sonarjs` rule stays on.
- **Options:** none
