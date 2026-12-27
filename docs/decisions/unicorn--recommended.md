# unicorn/recommended

- **Rule:** The `eslint-plugin-unicorn` `recommended` preset. It sets many `unicorn/*` rules.
- **Source:** [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn). The repo uses version 81. XO also includes this plugin. See [docs/sources.md](../sources.md).
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It catches many patterns that agents write, and most fixes are clear. The repo extends the preset and does not copy it. Each upgrade shows its changes in the resolved rules snapshot. The repo turns off two rules of the preset. See [unicorn--no-for-each.md](unicorn--no-for-each.md) and [unicorn--no-array-reduce.md](unicorn--no-array-reduce.md).
- **Options:** none

## What the preset sets

- It sets about 350 `unicorn/*` rules to `error`. It sets the rest to `off`.
- It turns off the core rules `logical-assignment-operators`, `no-negated-condition`, `no-nested-ternary` and `no-process-exit`. The plugin has its own rules for these. The plugin rule `unicorn/no-process-exit` is on.
- Unicorn 81 needs ESLint 10.4 or newer. The repo uses ESLint 10 for this reason.

## Rules that the owner reviewed and keeps on

- `unicorn/name-replacements`. Unicorn 81 renamed `prevent-abbreviations` to this name. The rule reports abbreviations in names, for example `cur`, `err` and `props`. It uses the default options. It checks variable names, parameter names and file names. It does not check property names. The defaults already allow React names such as `defaultProps` and `propTypes`, and Next.js functions such as `getServerSideProps`. The agent must rename the abbreviation. The repo does not add names to `allowList`. The fixture `tests/fixtures/unicorn--name-replacements/` proves the preset is active.
- `unicorn/filename-case`. The repo files use kebab case. Keep it on.
- `unicorn/no-null`. Use `undefined`. Keep it on.
- `unicorn/prefer-module`. The repo uses ES modules. Keep it on.
- `unicorn/no-process-exit`. Keep it on.
- No rule of the preset conflicts with `strictTypeChecked` in a way that blocks the repo. The repo lints itself with both and has no conflict.

## Rules to look at

- `unicorn/name-replacements` reports `props` and `ref` as variable names. React code uses both names. The owner decides if React consumers get an allow list entry or a rename.
