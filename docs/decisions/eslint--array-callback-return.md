# eslint/array-callback-return

- **Rule:** `array-callback-return`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** An array method such as `map` or `filter` that does not return a value is a bug, or it should be `forEach`. Return a value on each path of the callback, or use the right method. A bare `return;` is also an error. The option `checkForEach` reports a `forEach` callback that returns a value.
- **Options:** `{ allowImplicit: false, checkForEach: true }`
