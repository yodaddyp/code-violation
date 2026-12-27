# import-x/no-dynamic-require

- **Rule:** `import-x/no-dynamic-require`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** The rule `@typescript-eslint/no-require-imports` is in the `strictTypeChecked` preset. It reports each `require()` call, also a dynamic one. Use an `import` statement instead. Two rules would give two errors for one fix, and the advice of the `import-x` rule to use a string literal still leaves a `require()` call. The `typescript-eslint` rule stays on.
- **Options:** none
