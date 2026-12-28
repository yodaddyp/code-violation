# eslint/object-shorthand

- **Rule:** `object-shorthand`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** accepted
- **Why:** Use the short form in an object literal. Write `{ value }` and not `{ value: value }`. The option `avoidQuotes` keeps the long form for a method with a quoted key.
- **Options:** `'always'`, `{ ignoreConstructors: false, avoidQuotes: true }`
