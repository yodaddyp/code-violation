# import-x/no-named-default

- **Rule:** `import-x/no-named-default`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** The rule `unicorn/no-named-default` is in the `unicorn` recommended preset. It reports the same problem. Two rules would give two errors for one fix. The `unicorn` rule stays on.
- **Options:** none
