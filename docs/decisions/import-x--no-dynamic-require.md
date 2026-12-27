# import-x/no-dynamic-require

- **Rule:** `import-x/no-dynamic-require`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A `require` with a variable path hides what the module needs. Use a static `import`, or `import()` with a literal.
- **Options:** none
