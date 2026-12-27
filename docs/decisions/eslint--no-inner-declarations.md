# eslint/no-inner-declarations

- **Rule:** `no-inner-declarations`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** A function declaration inside a block is hard to read and hoists in a way that people do not expect. Move the function to the top level of the module or of the function body. Or assign an arrow function to a `const`. Use the option `blockScopedFunctions: disallow`, because the default `allow` ignores blocks in modules.
- **Options:** `'functions'`, `{ blockScopedFunctions: 'disallow' }`
