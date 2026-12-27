# import-x/no-mutable-exports

- **Rule:** `import-x/no-mutable-exports`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** An exported `let` or `var` changes under the feet of the importer. Export a `const`, or export a function that returns the value.
- **Options:** none
