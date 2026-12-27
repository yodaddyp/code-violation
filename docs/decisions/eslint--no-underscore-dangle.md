# eslint/no-underscore-dangle

- **Rule:** `no-underscore-dangle`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** A leading or trailing underscore in a name shows a private member by habit. Use a `#private` field, or the `private` keyword, and a plain name. The message says only that the underscore is not allowed.
- **Options:** `{ allow: [], allowAfterThis: false, allowAfterSuper: false, enforceInMethodNames: true }`
