# eslint/no-caller

- **Rule:** `no-caller`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** `arguments.callee` and `arguments.caller` do not work in strict mode. Give the function a name and call it by name.
- **Options:** none
