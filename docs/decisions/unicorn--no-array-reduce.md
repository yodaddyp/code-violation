# unicorn/no-array-reduce

- **Rule:** `unicorn/no-array-reduce`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** rejected
- **Why:** The rule pushes the agent to use loops. Array methods such as `reduce` fit the style of this repo better. The message does not say what to do instead.
- **Options:** none
