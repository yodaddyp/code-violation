# eslint/curly

- **Rule:** `curly`
- **Source:** [Airbnb `best-practices.js`](https://github.com/airbnb/javascript/blob/master/packages/eslint-config-airbnb-base/rules/best-practices.js).
- **Decision:** accepted
- **Why:** Braces make the block of a branch clear. An agent that adds a second line to a brace-less branch then does not change the logic by mistake. Add braces around the body. The option `multi-line` allows a body on the same line as the `if`.
- **Options:** `'multi-line'`
