# eslint/no-unreachable-loop

- **Rule:** `no-unreachable-loop`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** A loop whose body always ends on the first pass is not a loop. Use `if` for one pass, or `find` to take the first item.
- **Options:** none
