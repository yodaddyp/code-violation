# eslint/no-script-url

- **Rule:** `no-script-url`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A `javascript:` URL runs code from a string, like `eval`. Use a real URL or an event handler.
- **Options:** none
