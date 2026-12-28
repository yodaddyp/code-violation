# jsx-a11y-x/lang

- **Rule:** `jsx-a11y-x/lang`
- **Source:** [Airbnb `jsx-a11y/lang`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/rules/react-a11y.js)
- **Decision:** accepted
- **Why:** Screen readers use the `lang` value of `<html>` to pick a voice. A wrong value such as `zz` gives the wrong voice. TypeScript accepts any string. The `strict` preset does not turn this rule on.
- **Options:** none
