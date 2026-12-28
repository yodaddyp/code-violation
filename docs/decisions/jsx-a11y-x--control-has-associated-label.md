# jsx-a11y-x/control-has-associated-label

- **Rule:** `jsx-a11y-x/control-has-associated-label`
- **Source:** [Airbnb `jsx-a11y/control-has-associated-label`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb/rules/react-a11y.js)
- **Decision:** accepted
- **Why:** A button or link without a text label is empty for a screen reader. The agent must add text or an `aria-label`. The `strict` preset turns this rule off. This record turns it on at `error`.
- **Options:** The element and role lists of the `strict` preset. `labelAttributes` is `['label']`. `depth` is `5`. The agent finds a label up to five levels down in the JSX tree.
