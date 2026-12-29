# import-x/no-mutable-exports

- **Rule:** `import-x/no-mutable-exports`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** `functional/no-let` reports every `let`, including `export let`. It has wider coverage, so this rule is a duplicate. `no-var` reports `var`.
- **Options:** none
