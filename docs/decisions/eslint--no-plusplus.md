# eslint/no-plusplus

- **Rule:** `no-plusplus`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** The `++` and `--` operators can break code when a semicolon is missing. Write `count += 1`. The message says only that the operator is not allowed.
- **Options:** none
