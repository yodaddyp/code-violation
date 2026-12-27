# import-x/order

- **Rule:** `import-x/order`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** Put Node.js built-ins and packages before the files of the project. A fixed order makes imports easy to scan and keeps diffs small. The group `builtin`, `external` and `internal` is one block, as in Airbnb.
- **Options:** `{ groups: [['builtin', 'external', 'internal']] }`
