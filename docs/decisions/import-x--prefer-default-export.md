# import-x/prefer-default-export

- **Rule:** `import-x/prefer-default-export`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** A default export lets each importer give the value a different name, so one thing gets many names. `code-violation/single-export` checks single responsibility with named exports: in the `named` style it bans `export default` and keeps one export name for each file. See [code-violation--single-export.md](code-violation--single-export.md).
- **Options:** none

`code-violation/single-export` with `style: 'default'` replaces this rule for projects that keep default exports. It is stricter. The Airbnb rule asks for a default export only when a file has exactly one export, and it puts no limit on the number of exports. The custom rule also limits each file to one work export.
