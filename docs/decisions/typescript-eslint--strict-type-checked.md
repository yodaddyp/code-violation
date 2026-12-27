# typescript-eslint/strict-type-checked

- **Rule:** The `typescript-eslint` `strictTypeChecked` preset. It sets many `@typescript-eslint/*` rules.
- **Source:** Base sets in [docs/sources.md](../sources.md). The typescript-eslint team maintains the preset.
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It is the strictest preset that they offer. It uses type information, for example in `@typescript-eslint/no-floating-promises`. The preset also turns off core rules that a TypeScript rule replaces, for example `no-unused-vars` and `no-undef`. It turns on `no-var`, `prefer-const`, `prefer-rest-params` and `prefer-spread`. The repo extends the preset and does not copy it. Each upgrade shows its changes in the resolved rules snapshot. When a message does not tell the agent what to do, the package replaces the message and keeps the rule ID. Each such rule has its own record.
- **Options:** none
