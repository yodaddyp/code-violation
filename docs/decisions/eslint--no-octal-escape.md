# eslint/no-octal-escape

- **Rule:** `no-octal-escape`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports an octal escape sequence in a string, because modules are in strict mode.
- **Options:** none
