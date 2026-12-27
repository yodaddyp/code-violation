# eslint/new-cap

- **Rule:** `new-cap`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** A name that follows `new` must start with a capital letter. Rename the constructor, or call a function without `new`. Airbnb has an ignore list for Immutable.js. This repo does not use it.
- **Options:** `{ newIsCap: true, newIsCapExceptions: [], capIsNew: false }`
