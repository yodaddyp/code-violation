# eslint/valid-typeof

- **Rule:** `valid-typeof`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** Compare `typeof` only with a valid type name. This uses the option `requireStringLiterals`, so the rule does not allow a variable on the other side.
- **Options:** `{ requireStringLiterals: true }`
