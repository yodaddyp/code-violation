# eslint/recommended

- **Rule:** The `@eslint/js` `recommended` preset. It sets many `eslint/*` rules.
- **Source:** Base sets in [docs/sources.md](../sources.md). The ESLint team maintains the preset.
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It catches real errors, such as `no-debugger`. The repo extends it and does not copy it. Each upgrade shows its changes in the resolved rules snapshot. When a core message does not tell the agent what to do, the package runs a copy of the rule as `code-violation/<rule-name>` and moves each config entry of the core rule to the copy. Each copy has its own record.
- **Options:** none
