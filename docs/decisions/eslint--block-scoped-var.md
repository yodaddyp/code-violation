# eslint/block-scoped-var

- **Rule:** `block-scoped-var`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The rule checks only `var`, and `no-var` bans `var`. Use `const` and `let`.
- **Options:** none
