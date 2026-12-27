# unicorn/name-replacements

- **Rule:** `unicorn/name-replacements`
- **Source:** The `eslint-plugin-unicorn` `recommended` preset. See [unicorn--recommended.md](unicorn--recommended.md).
- **Decision:** accepted
- **Why:** Names must not use abbreviations. The agent renames the name that the rule reports. The names `props` and `ref` are React API names, not abbreviations that an agent chose, so they are allowed.
- **Options:** `allowList: { props: true, ref: true }`
