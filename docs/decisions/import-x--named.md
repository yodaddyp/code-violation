# import-x/named

- **Rule:** `import-x/named`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports a named import that does not exist. `eslint-plugin-import-x` turns the rule off in its own TypeScript setup.
- **Options:** none
