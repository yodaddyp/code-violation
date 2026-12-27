# eslint-react/dom-no-unknown-property

- **Rule:** `@eslint-react/dom-no-unknown-property`
- **Source:** [Airbnb `react/no-unknown-property`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/rules/react.js)
- **Decision:** accepted
- **Why:** React does not know an attribute such as `stroke-width` or `class`. The agent must write `strokeWidth` or `className`. TypeScript checks only plain attribute names, so hyphenated names pass the compiler. The `strict-type-checked` preset does not turn this rule on.
- **Options:** none
