# eslint/no-new-wrappers

- **Rule:** `no-new-wrappers`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule `unicorn/new-for-builtins` is in the `unicorn` recommended preset. It reports the same problem. Its message tells the agent what to do: "Use `String()` instead of `new String()`." The core message does not. The rule `sonarjs/no-primitive-wrappers` also reports it. Two rules would give two errors for one fix, so the core rule is not on.
- **Options:** none
