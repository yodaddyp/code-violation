# unicorn/no-array-reduce

- **Rule:** `unicorn/no-array-reduce`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** rejected
- **Why:** The rule says "Prefer other types of loop for readability". It pushes the agent to use loops. The owner prefers array methods such as `reduce`. The message does not say what to do instead.
- **Options:** none. The rule is `off`.
