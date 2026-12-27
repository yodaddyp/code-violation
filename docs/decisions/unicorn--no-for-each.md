# unicorn/no-for-each

- **Rule:** `unicorn/no-for-each`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** rejected
- **Why:** The rule pushes the agent to use `for...of` loops. Array methods such as `forEach` fit the style of this repo better.
- **Options:** none
