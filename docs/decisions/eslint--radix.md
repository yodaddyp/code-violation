# eslint/radix

- **Rule:** `radix`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** A call to `parseInt` without a radix can read the text in the wrong base. Pass the radix, for example `parseInt(text, 10)`, or use `Number(text)`.
- **Options:** none
