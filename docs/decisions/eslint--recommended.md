# eslint/recommended

- **Rule:** The `@eslint/js` `recommended` preset. It sets many `eslint/*` rules.
- **Source:** Base sets in [docs/sources.md](../sources.md). The ESLint team maintains the preset.
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It catches real errors, such as `no-debugger`. The repo extends it and does not copy it. Each upgrade shows its changes in the resolved rules snapshot.
- **Options:** none

## ESLint 10 changes

The repo uses ESLint 10 and `@eslint/js` 10. The package is not published, so ESLint 9 support has no value. The preset changed in these ways:

- It adds `no-unassigned-vars`, `no-useless-assignment` and `preserve-caught-error` at `error`.
- It sets `no-shadow-restricted-names` to `reportGlobalThis: true`.
- It sets `no-constant-binary-expression` to `checkRelationalComparisons: false`.
- It lists the default options of `no-unused-vars`, which stays `off` because `strictTypeChecked` uses the TypeScript rule.

The owner accepts each change as part of the preset.
