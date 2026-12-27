# eslint-react/dom-no-string-style-prop

- **Rule:** `@eslint-react/dom-no-string-style-prop`
- **Source:** [Airbnb `react/style-prop-object`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/rules/react.js)
- **Decision:** accepted
- **Why:** React needs an object for `style`. A string throws an error at run time. The agent must write `style={{ color: 'red' }}`. The `strict-type-checked` preset does not turn this rule on. The error message tells the agent to use an object.
- **Options:** none
