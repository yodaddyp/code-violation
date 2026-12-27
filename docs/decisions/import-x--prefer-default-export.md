# import-x/prefer-default-export

- **Rule:** `import-x/prefer-default-export`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A module with one export must use a default export. It makes the author think about single responsibility: one module, one thing. Rename the file for what the default export is.
- **Options:** none
