# eslint/no-template-curly-in-string

- **Rule:** `no-template-curly-in-string`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** A normal string with `${name}` inside is probably a template literal with the wrong quotes. Use backticks.
- **Options:** none
