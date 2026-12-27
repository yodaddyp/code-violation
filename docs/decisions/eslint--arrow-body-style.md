# eslint/arrow-body-style

- **Rule:** `arrow-body-style`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** accepted
- **Why:** An arrow function whose body is one `return` does not need braces. Write `(x) => x * 2`.
- **Options:** `'as-needed'`, `{ requireReturnForObjectLiteral: false }`
