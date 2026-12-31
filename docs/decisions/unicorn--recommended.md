# unicorn/recommended

- **Rule:** The `eslint-plugin-unicorn` `recommended` preset. It sets many `unicorn/*` rules.
- **Source:** [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn). XO also includes this plugin. See [docs/sources.md](../sources.md).
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It catches many patterns that agents write, and most fixes are clear. The repo extends the preset and does not copy it. The rules `unicorn/no-for-each`, `unicorn/no-array-reduce`, `unicorn/no-array-callback-reference` and `unicorn/require-array-sort-compare` are off. Each has its own record.
- **Options:** none
