# eslint/strict

- **Rule:** `strict`
- **Source:** [Airbnb `strict.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/strict.js).
- **Decision:** rejected
- **Why:** The rule `unicorn/prefer-module` is in the `unicorn` recommended preset. It reports a `use strict` directive too, and it also reports CommonJS code. Two rules would give two errors for one fix. The `unicorn` rule stays on.
- **Options:** none
