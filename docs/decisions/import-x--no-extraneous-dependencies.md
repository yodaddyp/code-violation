# import-x/no-extraneous-dependencies

- **Rule:** `import-x/no-extraneous-dependencies`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A package that `package.json` does not list can disappear or change version. Add the package to `package.json`, or remove the import. The options list the files that may import a `devDependency`. They use `.ts` file names, where Airbnb uses `.js`. They also keep the globs for tools that this repo uses, and drop globs for tools that it does not use.
- **Options:** `{ devDependencies: ['tests/**', '**/__tests__/**', '**/__mocks__/**', '**/*{.,_}{test,spec}.{ts,tsx}', '**/*.config.{ts,mts,cts}'], optionalDependencies: false }`
