# eslint/strict

- **Rule:** `strict`
- **Source:** [Airbnb `strict.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/strict.js).
- **Decision:** accepted
- **Why:** A modern module is always in strict mode. A `use strict` directive does nothing. Remove it.
- **Options:** `'never'`
