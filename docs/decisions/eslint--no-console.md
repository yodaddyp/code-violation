# eslint/no-console

- **Rule:** `no-console`
- **Source:** [Airbnb `errors.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/errors.js).
- **Decision:** accepted
- **Why:** A `console` call leaves debug output in production. Use the logger of the app. Airbnb sets this rule to `warn`. This repo uses `error`, because the repo never uses `warn`.
- **Options:** none
