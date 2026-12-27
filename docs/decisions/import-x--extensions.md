# import-x/extensions

- **Rule:** `import-x/extensions`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** rejected
- **Why:** The file extension in an import path follows `moduleResolution` in `tsconfig.json`, and the compiler checks it. The Airbnb option `never` for `js` does not fit a TypeScript project that imports `.ts` files.
- **Options:** none
