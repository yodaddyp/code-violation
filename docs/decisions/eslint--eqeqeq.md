# eslint/eqeqeq

- **Rule:** `eqeqeq`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** Use `===` and `!==`. The loose operators convert types in ways that people do not expect. The option `null: ignore` allows `value == null` to test for both `null` and `undefined`.
- **Options:** `'always'`, `{ null: 'ignore' }`
