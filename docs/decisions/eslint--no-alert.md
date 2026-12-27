# eslint/no-alert

- **Rule:** `no-alert`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `alert`, `confirm` and `prompt` block the page and are not for production code. Use the UI components of the app. Airbnb sets this rule to `warn`. This repo uses `error`, because the repo never uses `warn`.
- **Options:** none
