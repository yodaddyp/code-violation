# eslint/default-case

- **Rule:** `default-case`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A `switch` without a `default` case hides the values that nobody handles. Add a `default` case that throws or returns. Airbnb allows a `// no default` comment to skip the rule. This repo does not use that option, because the comment works like `eslint-disable`.
- **Options:** none
