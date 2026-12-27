# import-x/no-relative-packages

- **Rule:** `import-x/no-relative-packages`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A relative path into another package skips its public entry point. Import the package by name.
- **Options:** none
