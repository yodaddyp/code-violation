# import-x/no-webpack-loader-syntax

- **Rule:** `import-x/no-webpack-loader-syntax`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A loader name in an import path ties the code to webpack. Put the loader in the bundler config.
- **Options:** none
