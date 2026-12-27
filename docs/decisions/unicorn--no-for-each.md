# unicorn/no-for-each

- **Rule:** `unicorn/no-for-each`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. Unicorn 81 renamed `no-array-for-each` to this name. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** rejected
- **Why:** The rule pushes the agent to use `for...of` loops. The owner prefers array methods. The message gives a fix, but the fix goes against the owner's style.
- **Options:** none. The rule is `off`.
