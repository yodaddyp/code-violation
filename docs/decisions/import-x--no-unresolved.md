# import-x/no-unresolved

- **Rule:** `import-x/no-unresolved`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** The TypeScript compiler reports an import that does not resolve. The rule needs a resolver setup that repeats the `tsconfig.json` settings.
- **Options:** none
