# import-x/no-import-module-exports

- **Rule:** `import-x/no-import-module-exports`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A file that uses `import` must not assign `module.exports`. Use `export`.
- **Options:** `{ exceptions: [] }`
