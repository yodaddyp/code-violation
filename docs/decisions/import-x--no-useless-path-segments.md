# import-x/no-useless-path-segments

- **Rule:** `import-x/no-useless-path-segments`
- **Source:** [Airbnb `imports.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/imports.js).
- **Decision:** accepted
- **Why:** A path with `./` or `../` segments that cancel each other is hard to read. Write the shortest path.
- **Options:** `{ commonjs: true }`
