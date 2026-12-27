# eslint/func-names

- **Rule:** `func-names`
- **Source:** [Airbnb `style.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/style.js).
- **Decision:** accepted
- **Why:** Give each function expression a name. The name shows in stack traces. Airbnb sets this rule to `warn`. This repo uses `error`, because the repo never uses `warn`.
- **Options:** none
