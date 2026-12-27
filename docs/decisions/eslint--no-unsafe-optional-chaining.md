# eslint/no-unsafe-optional-chaining

- **Rule:** `no-unsafe-optional-chaining`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** An optional chain that is used in arithmetic can give `NaN`. Check for `undefined` first. This uses the option `disallowArithmeticOperators`, so the rule also reports arithmetic on an optional chain.
- **Options:** `{ disallowArithmeticOperators: true }`
