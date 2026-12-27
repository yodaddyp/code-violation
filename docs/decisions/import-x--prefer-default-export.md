# import-x/prefer-default-export

- **Rule:** `import-x/prefer-default-export`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** A default export lets each importer give the value a different name, so one thing gets many names. Single responsibility is better checked with named exports: a custom rule for one named export per module is a separate decision.
- **Options:** none
