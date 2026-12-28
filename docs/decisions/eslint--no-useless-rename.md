# eslint/no-useless-rename

- **Rule:** `no-useless-rename`
- **Source:** [Airbnb `es6.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/es6.js).
- **Decision:** accepted
- **Why:** A rename to the same name does nothing. Write `{ a }` and not `{ a: a }`, also in `import` and `export`.
- **Options:** `{ ignoreDestructuring: false, ignoreImport: false, ignoreExport: false }`
