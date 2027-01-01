# unicorn/consistent-boolean-name

- **Rule:** `unicorn/consistent-boolean-name`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** accepted
- **Why:** The rule requires a boolean name to start with `is`, `has` or a similar word. The `where` prefix names a condition callback. See [code-violation--array-callback-name.md](code-violation--array-callback-name.md). A factory such as `whereId(userId)` returns a function, not a boolean, so the rule would flag it. The rule therefore ignores names that start with `where`. It checks every other name.
- **Options:** `{ "ignore": ["^where[A-Z]"] }`
