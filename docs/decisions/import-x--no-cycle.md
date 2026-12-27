# import-x/no-cycle

- **Rule:** `import-x/no-cycle`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** Two modules that import each other are hard to test and to change. Move the shared code to a third module that both import.
- **Options:** `{ maxDepth: Infinity }`
