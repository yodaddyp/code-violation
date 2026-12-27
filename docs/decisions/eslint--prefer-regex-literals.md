# eslint/prefer-regex-literals

- **Rule:** `prefer-regex-literals`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** Write a fixed pattern as a literal. Write `/abc/` and not `new RegExp('abc')`. Use `RegExp` only for a pattern that you build at run time. The option `disallowRedundantWrapping` also reports `new RegExp(/abc/)`.
- **Options:** `{ disallowRedundantWrapping: true }`
