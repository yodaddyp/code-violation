# sonarjs/recommended

- **Rule:** The `eslint-plugin-sonarjs` `recommended` preset (version 4.2.3). It sets about 230 `sonarjs/*` rules to `error`.
- **Source:** Base sets in [docs/sources.md](../sources.md). SonarSource maintains the preset.
- **Decision:** accepted
- **Why:** The rule authors maintain the preset. It finds bugs that the other presets miss, for example `sonarjs/no-identical-functions`, `sonarjs/no-nested-conditional` and `sonarjs/cognitive-complexity`. It also holds security rules and rules for tests, React, Vue, AWS and Lodash. These rules only report when the code uses that API. The repo extends the preset and does not copy it. The preset sets no rule to `warn`. Each upgrade shows its changes in the resolved rules snapshot.
- **Changes inside the preset:** Two rules for one problem give two errors for one fix, so the repo turns off one rule of each pair.
  - Off in the preset because the core rule has the weaker message: `eslint/no-delete-var`, `eslint/no-empty-character-class`, `eslint/no-fallthrough` and `eslint/no-useless-catch`. The `sonarjs` rule of the same name stays on.
  - Off in the preset because a core or `typescript-eslint` rule stays on: `sonarjs/deprecation`, `sonarjs/for-loop-increment-sign`, `sonarjs/no-array-delete`, `sonarjs/no-control-regex`, `sonarjs/no-duplicate-in-composite`, `sonarjs/no-invalid-regexp`, `sonarjs/no-misleading-character-class`, `sonarjs/no-regex-spaces`, `sonarjs/no-unused-vars` and `sonarjs/unused-import`.
  - Each of these rules has its own record.
- **Threshold:** `sonarjs/cognitive-complexity` keeps the default of 15. See [its record](sonarjs--cognitive-complexity.md).
- **Options:** none. The repo keeps the options of the preset.
